"use client";

import { useCallback, useState } from "react";

export type SortDirection = "asc" | "desc";

export function useAdminSort(initialKey: string) {
  const [key, setKey] = useState(initialKey);
  const [direction, setDirection] = useState<SortDirection>("asc");

  const toggle = useCallback(
    (next: string) => {
      if (next === key) {
        setDirection((dir) => (dir === "asc" ? "desc" : "asc"));
        return;
      }
      setKey(next);
      setDirection("asc");
    },
    [key]
  );

  return { key, direction, toggle };
}

export function priceSortValue(value: string) {
  const digits = value.replace(/[^\d]/g, "");
  return digits ? Number(digits) : 0;
}

function asSortable(value: string | number | boolean) {
  if (typeof value === "number" || typeof value === "boolean") return value;
  const text = value.trim();
  if (!text || text === "—") return "";
  const date = text.match(
    /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[,\s]+(\d{1,2}):(\d{2}))?/
  );
  if (date) {
    const [, day, month, year, hour = "0", minute = "0"] = date;
    return new Date(
      Number(year),
      Number(month) - 1,
      Number(day),
      Number(hour),
      Number(minute)
    ).getTime();
  }
  const iso = Date.parse(text);
  if (!Number.isNaN(iso) && /^\d{4}-\d{2}-\d{2}/.test(text)) return iso;
  return text;
}

export function sortRows<T>(
  rows: T[],
  direction: SortDirection,
  valueOf: (row: T) => string | number | boolean
) {
  const factor = direction === "asc" ? 1 : -1;
  return [...rows].sort((a, b) => {
    const left = asSortable(valueOf(a));
    const right = asSortable(valueOf(b));
    if (typeof left === "number" && typeof right === "number") {
      return (left - right) * factor;
    }
    if (typeof left === "boolean" && typeof right === "boolean") {
      return (Number(left) - Number(right)) * factor;
    }
    return (
      String(left).localeCompare(String(right), "vi", {
        numeric: true,
        sensitivity: "base",
      }) * factor
    );
  });
}
