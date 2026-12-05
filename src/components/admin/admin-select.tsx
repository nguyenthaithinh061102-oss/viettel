"use client";

import { useMemo } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export type AdminSelectOption = {
  value: string;
  label: string;
};

type AdminSelectProps = {
  id?: string;
  value: string;
  onValueChange: (value: string) => void;
  options: AdminSelectOption[];
  placeholder?: string;
  className?: string;
  triggerClassName?: string;
};

export function AdminSelect({
  id,
  value,
  onValueChange,
  options,
  placeholder = "Chọn…",
  className,
  triggerClassName,
}: AdminSelectProps) {
  const items = useMemo(
    () => Object.fromEntries(options.map((option) => [option.value, option.label])),
    [options]
  );

  return (
    <div className="relative w-full [&_input[aria-hidden=true]]:absolute [&_input[aria-hidden=true]]:size-px">
      <Select
        value={value}
        items={items}
        onValueChange={(next) => {
          if (next != null) onValueChange(String(next));
        }}
      >
        <SelectTrigger id={id} className={cn("w-full", triggerClassName)}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent
          align="start"
          alignItemWithTrigger={false}
          className={cn("w-(--anchor-width)", className)}
        >
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
