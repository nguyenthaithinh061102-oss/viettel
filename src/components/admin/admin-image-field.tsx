"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";
import { toast } from "@/components/admin/admin-toast";
import { Button } from "@/components/ui/button";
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
  /** cover: chỉ hiện ảnh, không hiện ô URL */
  variant?: "field" | "cover";
  hint?: string;
  /** Shown while value is empty. Not saved as the user's image. */
  fallbackSrc?: string;
};

export function AdminImageField({
  id,
  label = "Ảnh",
  value,
  onChange,
  slot = "card",
  variant = "field",
  hint,
  fallbackSrc,
}: AdminImageFieldProps) {
  const config = ADMIN_IMAGE_SLOTS[slot];
  const autoId = useId();
  const fileId = id ?? autoId;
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

  async function processFile(file: File) {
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
      const text = uploaded.error ?? "Không tải được ảnh. Hãy thử lại.";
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
    resetFileInput();
  }

  function handleFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    void processFile(file);
  }

  function clearImage() {
    if (value) void deleteMediaByUrl(value);
    clearBlob();
    setLocalPreview("");
    setMessage(null);
    onChange("");
    resetFileInput();
  }

  const preview = localPreview || value || fallbackSrc || "";
  const showingFallback = !localPreview && !value && Boolean(fallbackSrc);

  if (variant === "cover") {
    return (
      <div className="space-y-2">
        <Label htmlFor={fileId}>{label}</Label>
        {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
        <input
          ref={fileRef}
          id={fileId}
          type="file"
          accept={config.accept}
          className="sr-only"
          onChange={handleFile}
        />
        {preview ? (
          <div className="max-w-xl overflow-hidden rounded-lg ring-1 ring-[#ee0033]/15">
            {/* eslint-disable-next-line @next/next/no-img-element -- preview may be a storage URL */}
            <img
              src={preview}
              alt=""
              className="aspect-[1200/675] w-full object-cover"
            />
            <div className="flex gap-2 border-t bg-white px-3 py-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={uploading}
                onClick={() => fileRef.current?.click()}
              >
                <ImagePlus className="size-4" />
                {uploading ? "Đang tải…" : value ? "Đổi ảnh" : "Chọn ảnh"}
              </Button>
              {value ? (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={uploading}
                  onClick={clearImage}
                >
                  <Trash2 className="size-4" />
                  Xóa ảnh
                </Button>
              ) : null}
            </div>
          </div>
        ) : (
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              const file = event.dataTransfer.files?.[0];
              if (file) void processFile(file);
            }}
            className="flex aspect-[1200/675] w-full max-w-xl flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-[#ee0033]/30 bg-[#fff7f8] px-4 text-center text-sm text-muted-foreground hover:bg-[#fff1f3]"
          >
            <ImagePlus className="size-6 text-[#ee0033]/70" />
            {uploading
              ? "Đang tải ảnh…"
              : "Kéo thả hoặc bấm để chọn ảnh. JPEG, PNG, WebP. Tỷ lệ 1200 × 675."}
          </button>
        )}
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
    );
  }

  return (
    <div className="space-y-2">
      <Label htmlFor={fileId}>{label}</Label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <div
          className={cn(
            "flex shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#fff7f8] ring-1 ring-[#ee0033]/15",
            config.previewClassName
          )}
        >
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element -- preview may be a storage URL
            <img
              src={preview}
              alt="Xem trước"
              className={cn(
                "size-full",
                showingFallback || config.objectFit === "contain"
                  ? "object-contain p-1"
                  : "object-cover"
              )}
            />
          ) : (
            <ImagePlus className="size-6 text-[#ee0033]/70" />
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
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
                onClick={clearImage}
              >
                <Trash2 className="size-4" />
                Xóa ảnh
              </Button>
            ) : null}
          </div>
          <p className="text-xs text-muted-foreground">
            {showingFallback
              ? "Chưa có ảnh riêng — đang hiện ảnh mặc định của nhóm gói. Ảnh tải lên sẽ thay ảnh này."
              : config.hint}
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
