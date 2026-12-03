"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";
import { toast } from "@/components/admin/admin-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ADMIN_IMAGE_SLOTS,
  formatBytes,
  type AdminImageSlot,
} from "@/lib/admin-image-slots";
import { deleteMediaByUrl, uploadMedia } from "@/lib/media-storage";
import { cn } from "@/lib/utils";

type AdminImageFieldProps = {
  id?: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  /** Display / validation rules for this image use-case */
  slot?: AdminImageSlot;
};

export function AdminImageField({
  id,
  label = "Ảnh",
  value,
  onChange,
  slot = "card",
}: AdminImageFieldProps) {
  const config = ADMIN_IMAGE_SLOTS[slot];
  const autoId = useId();
  const fieldId = id ?? autoId;
  const fileId = `${fieldId}-file`;
  const fileRef = useRef<HTMLInputElement>(null);
  const blobUrlRef = useRef<string | null>(null);
  const [message, setMessage] = useState<{
    tone: "error" | "warn";
    text: string;
  } | null>(null);
  const [uploading, setUploading] = useState(false);
  const [localPreview, setLocalPreview] = useState("");

  useEffect(() => {
    return () => {
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
        blobUrlRef.current = null;
      }
    };
  }, []);

  function clearBlob() {
    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
      blobUrlRef.current = null;
    }
  }

  function resetFileInput() {
    if (fileRef.current) fileRef.current.value = "";
  }

  async function handleFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setMessage(null);

    const allowed = config.accept.split(",").map((t) => t.trim());
    if (!allowed.includes(file.type)) {
      const text = `Chỉ chấp nhận: ${allowed
        .map((t) => t.replace("image/", "").toUpperCase())
        .join(", ")}.`;
      setMessage({ tone: "error", text });
      toast({ title: "Định dạng ảnh không hợp lệ", description: text, tone: "destructive" });
      resetFileInput();
      return;
    }

    if (file.size > config.maxBytes) {
      const text = `Dung lượng ${formatBytes(file.size)} vượt tối đa ${formatBytes(config.maxBytes)}.`;
      setMessage({ tone: "error", text });
      toast({ title: "Ảnh quá lớn", description: text, tone: "destructive" });
      resetFileInput();
      return;
    }

    const url = URL.createObjectURL(file);
    clearBlob();
    blobUrlRef.current = url;
    setLocalPreview(url);
    setUploading(true);
    const uploaded = await uploadMedia(file, slot);
    setUploading(false);
    if (uploaded.error || !uploaded.url) {
      clearBlob();
      setLocalPreview("");
      const text = uploaded.error ?? "Không tải được ảnh lên Storage.";
      setMessage({ tone: "error", text });
      toast({ title: "Chưa tải được ảnh", description: text, tone: "destructive" });
      resetFileInput();
      return;
    }
    if (value && value !== uploaded.url) void deleteMediaByUrl(value);
    clearBlob();
    setLocalPreview("");
    onChange(uploaded.url);
    setMessage(null);
  }

  return (
    <div className="space-y-2">
      <Label htmlFor={fieldId}>{label}</Label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <div
          className={cn(
            "flex shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#fff7f8] ring-1 ring-[#ee0033]/15",
            config.previewClassName
          )}
        >
          {localPreview || value ? (
            // eslint-disable-next-line @next/next/no-img-element -- preview may be a storage URL
            <img
              src={localPreview || value}
              alt="Xem trước"
              className={cn(
                "size-full",
                config.objectFit === "contain" ? "object-contain" : "object-cover"
              )}
            />
          ) : (
            <ImagePlus className="size-6 text-[#ee0033]/70" />
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <Input
            id={fieldId}
            value={localPreview ? "" : value}
            disabled={uploading}
            onChange={(event) => {
              const next = event.target.value.trim();
              if (next.startsWith("data:")) {
                toast({
                  title: "Không lưu file ảnh vào database",
                  description: "Chọn file để tải lên Storage, hoặc dán một URL.",
                  tone: "destructive",
                });
                return;
              }
              setMessage(null);
              onChange(next);
            }}
            placeholder={uploading ? "Đang tải ảnh lên Storage…" : "URL ảnh sau khi tải lên"}
          />
          <div className="flex flex-wrap gap-2">
            <input
              ref={fileRef}
              id={fileId}
              type="file"
              accept={config.accept}
              className="sr-only"
              onChange={handleFile}
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={uploading}
              onClick={() => fileRef.current?.click()}
            >
              <ImagePlus className="size-4" />
              {uploading ? "Đang tải…" : "Chọn ảnh"}
            </Button>
            {value ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  if (value) void deleteMediaByUrl(value);
                  clearBlob();
                  setLocalPreview("");
                  setMessage(null);
                  onChange("");
                  resetFileInput();
                }}
              >
                <Trash2 className="size-4" />
                Xóa ảnh
              </Button>
            ) : null}
          </div>
          <p className="text-xs text-muted-foreground">
            {config.hint} File nằm ở Storage, database chỉ giữ đường dẫn.
          </p>
          {message ? (
            <p
              className={cn(
                "text-xs",
                message.tone === "error" ? "text-destructive" : "text-amber-700"
              )}
            >
              {message.text}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
