"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { TableHead } from "@/components/ui/table";
import type { SortDirection } from "@/lib/admin-sort";
import { cn } from "@/lib/utils";

type AdminSortHeadProps = {
  label: string;
  column: string;
  sortKey: string;
  direction: SortDirection;
  onSort: (column: string) => void;
  className?: string;
};

export function AdminSortHead({
  label,
  column,
  sortKey,
  direction,
  onSort,
  className,
}: AdminSortHeadProps) {
  const active = sortKey === column;
  return (
    <TableHead className={className}>
      <button
        type="button"
        onClick={() => onSort(column)}
        className="inline-flex cursor-pointer items-center gap-1 text-left font-medium"
        aria-label={`Sắp xếp theo ${label}`}
      >
        {label}
        <span className="inline-flex flex-col" aria-hidden>
          <ChevronUp
            className={cn(
              "size-3.5",
              active && direction === "asc"
                ? "text-[#ee0033]"
                : "text-muted-foreground"
            )}
          />
          <ChevronDown
            className={cn(
              "size-3.5",
              active && direction === "desc"
                ? "text-[#ee0033]"
                : "text-muted-foreground"
            )}
          />
        </span>
      </button>
    </TableHead>
  );
}
