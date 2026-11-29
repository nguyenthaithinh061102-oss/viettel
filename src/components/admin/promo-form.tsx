"use client";

import { useMemo } from "react";
import { AdminSelect } from "@/components/admin/admin-select";
import { AdminSubmitButton } from "@/components/admin/admin-submit-button";
import { toastSaved } from "@/components/admin/admin-toast";
import { useAdminFormState } from "@/components/admin/use-admin-form-state";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { todayDate } from "@/lib/admin-timestamps";
import { getAdminTypeOptions } from "@/lib/data";
import type { AdminPromo } from "@/types";

const groupOptions = getAdminTypeOptions("promo-group");

type PromoFormProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item?: AdminPromo | null;
  onSave: (item: AdminPromo) => void;
};

export function PromoForm({ open, onOpenChange, item, onSave }: PromoFormProps) {
  const isEdit = Boolean(item);
  const initial = useMemo(
    () => ({
      title: item?.title ?? "",
      group: item?.group ?? "wifi-6",
      description: item?.description ?? "",
    }),
    [item]
  );
  const { values, setField, dirty, saved } = useAdminFormState(
    initial,
    `${open}-${item?.id ?? "new-promo"}`
  );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!dirty) return;
    const now = todayDate();
    onSave({
      id: item?.id ?? `promo-${Date.now()}`,
      title: values.title.trim(),
      description: values.description.trim(),
      group: values.group as AdminPromo["group"],
      createdAt: item?.createdAt ?? now,
      updatedAt: now,
    });
    toastSaved(isEdit, "ưu đãi");
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Sửa ưu đãi" : "Thêm ưu đãi"}</DialogTitle>
          <DialogDescription>
            Form demo UI — thay đổi chỉ áp dụng trên giao diện.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="promo-title">Tiêu đề</Label>
            <Input
              id="promo-title"
              name="title"
              value={values.title}
              onChange={(event) => setField("title", event.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="promo-group">Nhóm</Label>
            <AdminSelect
              id="promo-group"
              value={values.group}
              onValueChange={(value) => setField("group", value)}
              options={groupOptions}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="promo-description">Mô tả</Label>
            <Textarea
              id="promo-description"
              name="description"
              value={values.description}
              onChange={(event) => setField("description", event.target.value)}
              rows={4}
              required
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Hủy
            </Button>
            <AdminSubmitButton
              dirty={dirty}
              saved={saved}
              isEdit={isEdit}
              createLabel="Thêm ưu đãi"
            />
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
