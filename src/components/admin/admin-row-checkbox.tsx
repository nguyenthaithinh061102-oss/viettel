"use client";

import { useAdminAccess } from "@/components/admin/admin-access";
import { Checkbox } from "@/components/ui/checkbox";
import { TableCell, TableHead } from "@/components/ui/table";

type AdminSelectHeadProps = {
  checked: boolean;
  disabled?: boolean;
  onCheckedChange: (checked: boolean) => void;
};

export function AdminSelectHead({
  checked,
  disabled,
  onCheckedChange,
}: AdminSelectHeadProps) {
  const { canEdit } = useAdminAccess();
  if (!canEdit) return null;

  return (
    <TableHead className="w-10">
      <Checkbox
        checked={checked}
        onCheckedChange={(value) => onCheckedChange(value === true)}
        aria-label="Chọn tất cả"
        disabled={disabled}
      />
    </TableHead>
  );
}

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
  const { canEdit } = useAdminAccess();
  if (!canEdit) return null;

  return (
    <TableCell onClick={(event) => event.stopPropagation()}>
      <Checkbox
        checked={checked}
        onCheckedChange={(value) => onCheckedChange(value === true)}
        aria-label={ariaLabel}
      />
    </TableCell>
  );
}
