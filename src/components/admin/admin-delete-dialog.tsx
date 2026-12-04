"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "@/components/admin/admin-toast";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type AdminDeleteDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description: string;
  successTitle?: string;
  successDescription?: string;
  onConfirm: () => void | boolean | Promise<void | boolean>;
};

export function AdminDeleteDialog({
  open,
  onOpenChange,
  title = "Xác nhận xóa",
  description,
  successTitle = "Đã xóa",
  successDescription = "Đã gỡ khỏi danh sách.",
  onConfirm,
}: AdminDeleteDialogProps) {
  const [pending, setPending] = useState(false);

  function close() {
    if (pending) return;
    onOpenChange(false);
  }

  async function confirm() {
    if (pending) return;
    setPending(true);
    try {
      const ok = await onConfirm();
      if (ok === false) return;
      onOpenChange(false);
      toast({
        title: successTitle,
        description: successDescription,
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(next) => (next ? onOpenChange(true) : close())}>
      <DialogContent className="sm:max-w-md" showCloseButton={!pending}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {pending ? (
          <div className="flex items-center gap-3 rounded-lg bg-[#fff7f8] px-3 py-3 text-sm text-[#ee0033]">
            <Loader2 className="size-5 shrink-0 animate-spin" aria-hidden />
            <span>Đang xóa, vui lòng đợi…</span>
          </div>
        ) : null}
        <DialogFooter>
          <Button type="button" variant="outline" disabled={pending} onClick={close}>
            Hủy
          </Button>
          <Button type="button" variant="destructive" disabled={pending} onClick={() => void confirm()}>
            {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null}
            {pending ? "Đang xóa…" : "Xóa"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
