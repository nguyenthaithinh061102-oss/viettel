"use client";

import Link from "next/link";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";

type AdminRowActionsProps = {
  /** Opens edit dialog / panel */
  onEdit?: () => void;
  /** Navigates to a dedicated edit page */
  editHref?: string;
};

export function AdminRowActions({ onEdit, editHref }: AdminRowActionsProps) {
  return (
    <div
      className="flex items-center justify-end"
      onClick={(event) => event.stopPropagation()}
    >
      {editHref ? (
        <Button
          variant="ghost"
          size="icon-sm"
          nativeButton={false}
          render={<Link href={editHref} />}
          aria-label="Sửa"
          title="Sửa"
        >
          <Pencil className="size-4" />
        </Button>
      ) : (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={onEdit}
          aria-label="Sửa"
          title="Sửa"
        >
          <Pencil className="size-4" />
        </Button>
      )}
    </div>
  );
}
