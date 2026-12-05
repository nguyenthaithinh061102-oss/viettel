"use client";

import { Trash2 } from "lucide-react";
import { useAdminAccess } from "@/components/admin/admin-access";
import { Button } from "@/components/ui/button";

type AdminBulkDeleteButtonProps = {
  count: number;
  onClick: () => void;
};

export function AdminBulkDeleteButton({
  count,
  onClick,
}: AdminBulkDeleteButtonProps) {
  const { canEdit } = useAdminAccess();
  if (!canEdit || count === 0) return null;

  return (
    <Button type="button" variant="destructive" onClick={onClick}>
      <Trash2 className="size-4" />
      Xóa ({count})
    </Button>
  );
}
