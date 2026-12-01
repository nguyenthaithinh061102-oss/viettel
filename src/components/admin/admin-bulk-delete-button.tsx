"use client";

import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type AdminBulkDeleteButtonProps = {
  count: number;
  onClick: () => void;
};

export function AdminBulkDeleteButton({
  count,
  onClick,
}: AdminBulkDeleteButtonProps) {
  if (count === 0) return null;

  return (
    <Button type="button" variant="destructive" onClick={onClick}>
      <Trash2 className="size-4" />
      Xóa ({count})
    </Button>
  );
}
