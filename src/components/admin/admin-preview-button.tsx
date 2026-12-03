"use client";

import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type AdminPreviewButtonProps = {
  dirty: boolean;
  saved?: boolean;
  onClick: () => void;
  label?: string;
  /** Allow opening preview even when the form is unchanged */
  allowWhenClean?: boolean;
};

export function AdminPreviewButton({
  dirty,
  saved = false,
  onClick,
  label = "Xem trước",
  allowWhenClean = false,
}: AdminPreviewButtonProps) {
  const enabled = allowWhenClean ? !saved : dirty && !saved;

  return (
    <Button
      type="button"
      disabled={!enabled}
      variant={enabled ? "default" : "outline"}
      className={cn(enabled && "bg-[#ee0033] text-white hover:bg-[#d4002d]")}
      onClick={onClick}
    >
      <Eye className="size-4" />
      {saved ? "Đã lưu" : !dirty && !allowWhenClean ? "Chưa có thay đổi" : label}
    </Button>
  );
}
