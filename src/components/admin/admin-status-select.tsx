"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAdminAccess } from "@/components/admin/admin-access";
import type { AdminSelectOption } from "@/components/admin/admin-select";
import { cn } from "@/lib/utils";

type AdminStatusSelectProps = {
  value: string;
  options: AdminSelectOption[];
  onValueChange: (value: string) => void;
  /** Highlight the "active / selling" style value */
  activeValue?: string;
  "aria-label"?: string;
  className?: string;
};

export function AdminStatusSelect({
  value,
  options,
  onValueChange,
  activeValue,
  "aria-label": ariaLabel = "Đổi trạng thái",
  className,
}: AdminStatusSelectProps) {
  const { canEdit } = useAdminAccess();
  const items = Object.fromEntries(
    options.map((option) => [option.value, option.label])
  );
  const isActive = activeValue ? value === activeValue : false;

  if (!canEdit) {
    return (
      <span
        className={cn(
          "inline-flex h-6 items-center rounded-md px-1.5 text-[11px] font-medium",
          isActive
            ? "bg-primary text-primary-foreground"
            : "bg-secondary text-secondary-foreground",
          className
        )}
      >
        {items[value] ?? value}
      </span>
    );
  }

  return (
    <Select
      value={value}
      items={items}
      onValueChange={(next) => {
        if (next != null) onValueChange(String(next));
      }}
    >
      <SelectTrigger
        size="sm"
        aria-label={ariaLabel}
        className={cn(
          "h-6 w-auto min-w-0 max-w-[9rem] gap-0.5 border-transparent px-1.5 py-0 text-[11px] font-medium shadow-none",
          "[&_svg]:!size-3 [&_svg]:opacity-90 [&_svg]:!text-current",
          isActive
            ? "bg-primary text-primary-foreground hover:bg-primary/90"
            : "bg-secondary text-secondary-foreground hover:bg-secondary/80",
          className
        )}
        onClick={(event) => event.stopPropagation()}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="start" alignItemWithTrigger={false}>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
