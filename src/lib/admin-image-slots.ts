export type AdminImageSlot = "card" | "hero" | "logo" | "og";

export type AdminImageSlotConfig = {
  /** Max upload size in bytes */
  maxBytes: number;
  /** How preview / public UI should fit */
  objectFit: "cover" | "contain";
  /** Tailwind classes for preview frame */
  previewClassName: string;
  /** Allowed MIME types */
  accept: string;
  hint: string;
};

/** Mỗi lần chọn ảnh. Bucket Storage phải cho phép cùng mức này. */
export const MAX_IMAGE_BYTES = 100 * 1024 * 1024;

export const ADMIN_IMAGE_SLOTS: Record<AdminImageSlot, AdminImageSlotConfig> = {
  card: {
    maxBytes: MAX_IMAGE_BYTES,
    objectFit: "contain",
    previewClassName: "h-28 w-40",
    accept: "image/jpeg,image/png,image/webp",
    hint: "JPEG, PNG hoặc WebP, tối đa 100MB. Không giới hạn chiều rộng và chiều cao. Ảnh gốc giữ nguyên, khung chỉ để xem trước.",
  },
  hero: {
    maxBytes: MAX_IMAGE_BYTES,
    objectFit: "contain",
    previewClassName: "h-28 w-44",
    accept: "image/jpeg,image/png,image/webp",
    hint: "JPEG, PNG hoặc WebP, tối đa 100MB. Không giới hạn chiều rộng và chiều cao. Ảnh gốc giữ nguyên, khung chỉ để xem trước.",
  },
  logo: {
    maxBytes: MAX_IMAGE_BYTES,
    objectFit: "contain",
    previewClassName: "h-28 w-40",
    accept: "image/jpeg,image/png,image/webp,image/svg+xml",
    hint: "SVG, JPEG, PNG hoặc WebP, tối đa 100MB. Không giới hạn chiều rộng và chiều cao. Ảnh gốc giữ nguyên, khung chỉ để xem trước.",
  },
  og: {
    maxBytes: MAX_IMAGE_BYTES,
    objectFit: "contain",
    previewClassName: "h-28 w-44",
    accept: "image/jpeg,image/png,image/webp",
    hint: "JPEG, PNG hoặc WebP, tối đa 100MB. Không giới hạn chiều rộng và chiều cao. Ảnh gốc giữ nguyên, khung chỉ để xem trước.",
  },
};

export function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
