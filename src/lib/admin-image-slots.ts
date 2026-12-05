export type AdminImageSlot = "card" | "hero" | "logo" | "og";

export type AdminImageSlotConfig = {
  /** Max upload size in bytes */
  maxBytes: number;
  /** Soft warn below this width */
  minWidth: number;
  /** Soft warn below this height */
  minHeight: number;
  /** Reject upload if below min (OG only) */
  strictMin: boolean;
  /** How preview / public UI should fit */
  objectFit: "cover" | "contain";
  /** Tailwind classes for preview frame */
  previewClassName: string;
  /** Allowed MIME types */
  accept: string;
  hint: string;
};

export const ADMIN_IMAGE_SLOTS: Record<AdminImageSlot, AdminImageSlotConfig> = {
  card: {
    maxBytes: 2 * 1024 * 1024,
    minWidth: 800,
    minHeight: 600,
    strictMin: false,
    objectFit: "cover",
    previewClassName: "size-24",
    accept: "image/jpeg,image/png,image/webp",
    hint: "Khuyến nghị ≥800×600 (JPEG/PNG/WebP), tối đa 2MB. Ảnh lớn sẽ được cắt vừa khung.",
  },
  hero: {
    maxBytes: 3 * 1024 * 1024,
    minWidth: 800,
    minHeight: 800,
    strictMin: false,
    objectFit: "contain",
    previewClassName: "size-28",
    accept: "image/jpeg,image/png,image/webp",
    hint: "Khuyến nghị ≥800×800, nền trong suốt (PNG/WebP), tối đa 3MB. Giữ tỷ lệ - không cắt.",
  },
  logo: {
    maxBytes: 1 * 1024 * 1024,
    minWidth: 128,
    minHeight: 128,
    strictMin: false,
    objectFit: "contain",
    previewClassName: "size-24",
    accept: "image/jpeg,image/png,image/webp,image/svg+xml",
    hint: "Khuyến nghị SVG hoặc PNG ≥128px, tối đa 1MB.",
  },
  og: {
    maxBytes: 2 * 1024 * 1024,
    minWidth: 1200,
    minHeight: 630,
    strictMin: true,
    objectFit: "cover",
    previewClassName: "h-24 w-44",
    accept: "image/jpeg,image/png,image/webp",
    hint: "Bắt buộc ≥1200×630 (tỷ lệ ~1.91:1), JPEG/PNG/WebP, tối đa 2MB.",
  },
};

export function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
