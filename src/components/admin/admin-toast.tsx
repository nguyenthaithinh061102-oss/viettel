"use client";

import { useSyncExternalStore } from "react";
import { CheckCircle2, Trash2, X } from "lucide-react";
import { cn } from "cn";

type ToastTone = "success" | "destructive";

type ToastItem = {
  id: string;
  title: string;
  description?: string;
  tone: ToastTone;
};

let toasts: ToastItem[] = [];
const listeners = new Set<() => void>();
const timers = new Map<string, ReturnType<typeof setTimeout>>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return toasts;
}

function dismiss(id: string) {
  const timer = timers.get(id);
  if (timer) {
    clearTimeout(timer);
    timers.delete(id);
  }
  toasts = toasts.filter((item) => item.id !== id);
  emit();
}

export function toastSaved(isEdit: boolean, entityLabel: string) {
  toast({
    title: isEdit ? `Đã cập nhật ${entityLabel}` : `Đã thêm ${entityLabel}`,
    description: "Thao tác demo — chưa lưu vào hệ thống.",
  });
}

export function toast(input: {
  title: string;
  description?: string;
  tone?: ToastTone;
  durationMs?: number;
}) {
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const item: ToastItem = {
    id,
    title: input.title,
    description: input.description,
    tone: input.tone ?? "success",
  };
  toasts = [...toasts, item].slice(-4);
  emit();

  const duration = input.durationMs ?? 3200;
  timers.set(
    id,
    setTimeout(() => {
      dismiss(id);
    }, duration)
  );
}

export function AdminToaster() {
  const items = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  if (items.length === 0) return null;

  return (
    <div className="pointer-events-none fixed right-4 bottom-4 z-[100] flex w-[min(100%-2rem,22rem)] flex-col gap-2">
      {items.map((item) => {
        const Icon = item.tone === "destructive" ? Trash2 : CheckCircle2;
        return (
          <div
            key={item.id}
            className={cn(
              "pointer-events-auto flex items-start gap-3 rounded-xl border bg-white px-3.5 py-3 shadow-lg ring-1",
              item.tone === "destructive"
                ? "border-destructive/20 ring-destructive/15"
                : "border-[#ee0033]/15 ring-[#ee0033]/10"
            )}
            role="status"
          >
            <Icon
              className={cn(
                "mt-0.5 size-4 shrink-0",
                item.tone === "destructive" ? "text-destructive" : "text-[#ee0033]"
              )}
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-foreground">{item.title}</p>
              {item.description ? (
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {item.description}
                </p>
              ) : null}
            </div>
            <button
              type="button"
              className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label="Đóng thông báo"
              onClick={() => dismiss(item.id)}
            >
              <X className="size-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
