"use client";

import { Checkbox } from "@/components/ui/checkbox";

type AdminRowCheckboxProps = {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  "aria-label"?: string;
};

export function AdminRowCheckbox({
  checked,
  onCheckedChange,
  "aria-label": ariaLabel = "Chọn dòng",
}: AdminRowCheckboxProps) {
  return (
    <div onClick={(event) => event.stopPropagation()}>
      <Checkbox
        checked={checked}
        onCheckedChange={onCheckedChange}
        aria-label={ariaLabel}
      />
    </div>
  );
}
