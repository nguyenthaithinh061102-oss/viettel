"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type AdminSubmitButtonProps = {
  dirty: boolean;
  saved?: boolean;
  isEdit: boolean;
  createLabel: string;
};

export function AdminSubmitButton({
  dirty,
  saved = false,
  isEdit,
  createLabel,
}: AdminSubmitButtonProps) {
  const enabled = dirty && !saved;

  let label: string;
  if (!dirty) {
    label = isEdit ? "Không có thay đổi" : "Nhập thông tin để thêm";
  } else if (saved) {
    label = "Đã ghi nhận";
  } else {
    label = isEdit ? "Lưu thay đổi" : createLabel;
  }

  return (
    <Button
      type="submit"
      disabled={!enabled}
      variant={enabled ? "default" : "outline"}
      className={cn(
        enabled && "bg-[#ee0033] text-white hover:bg-[#d4002d]"
      )}
    >
      {label}
    </Button>
  );
}
