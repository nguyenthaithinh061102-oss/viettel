"use client";

import { ImageIcon } from "lucide-react";
import { cn } from "cn";

type AdminThumbProps = {
  src?: string | null;
  alt: string;
  className?: string;
  fit?: "cover" | "contain";
};

export function AdminThumb({
  src,
  alt,
  className,
  fit = "cover",
}: AdminThumbProps) {
  if (!src) {
    return (
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-md bg-[#ee0033]/8 text-[#ee0033]",
          className
        )}
        aria-hidden
      >
        <ImageIcon className="size-4" />
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- admin demo thumbs / blob URLs
    <img
      src={src}
      alt={alt}
      className={cn(
        "shrink-0 rounded-md ring-1 ring-[#ee0033]/15",
        fit === "contain"
          ? "size-12 bg-[#fff5f5] object-contain p-0.5"
          : "size-10 object-cover",
        className
      )}
    />
  );
}
