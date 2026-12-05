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
import { cn } from "@/lib/utils";

type AdminImageFieldProps = {
  id?: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  /** Display / validation rules for this image use-case */
  slot?: AdminImageSlot;
};

function readImageDimensions(
  url: string
): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.onload = () =>
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
    img.onerror = () => reject(new Error("Không đọc được kích thước ảnh."));
    img.src = url;
  });
}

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

    try {
      const { width, height } = await readImageDimensions(url);
      const tooSmall =
        width < config.minWidth || height < config.minHeight;

      if (tooSmall && config.strictMin) {
        URL.revokeObjectURL(url);
        const text = `Cần tối thiểu ${config.minWidth}×${config.minHeight}px (hiện ${width}×${height}).`;
        setMessage({ tone: "error", text });
        toast({
          title: "Độ phân giải không đủ",
          description: text,
          tone: "destructive",
        });
        resetFileInput();
        return;
      }

      clearBlob();
      blobUrlRef.current = url;
      onChange(url);

      if (tooSmall) {
        const text = `Ảnh ${width}×${height} nhỏ hơn khuyến nghị ${config.minWidth}×${config.minHeight} — có thể bị mờ.`;
        setMessage({ tone: "warn", text });
        toast({
          title: "Ảnh nhỏ hơn khuyến nghị",
          description: text,
        });
      } else {
        setMessage(null);
      }
    } catch {
      URL.revokeObjectURL(url);
      const text = "Không đọc được file ảnh. Thử file khác.";
      setMessage({ tone: "error", text });
      toast({ title: "Ảnh không hợp lệ", description: text, tone: "destructive" });
      resetFileInput();
    }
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
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element -- preview supports blob: URLs
            <img
              src={value}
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
            value={value}
            onChange={(event) => {
              setMessage(null);
              onChange(event.target.value);
            }}
            placeholder="/seed/wifi6-modem.jpg hoặc URL ảnh"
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
              onClick={() => fileRef.current?.click()}
            >
              <ImagePlus className="size-4" />
              Chọn ảnh
            </Button>
            {value ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  clearBlob();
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
          <p className="text-xs text-muted-foreground">{config.hint}</p>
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
