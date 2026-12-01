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
import { todayDate } from "@/lib/admin-timestamps";
import { adminTypeDomainLabel } from "@/lib/data";
import type { AdminType, AdminTypeDomain } from "@/types";

const domainOptions = (
  Object.entries(adminTypeDomainLabel) as [AdminTypeDomain, string][]
).map(([value, label]) => ({ value, label }));

const activeOptions = [
  { value: "active", label: "Đang dùng" },
  { value: "inactive", label: "Ẩn" },
];

type TypeFormProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item?: AdminType | null;
  defaultDomain?: AdminTypeDomain;
  onSave: (item: AdminType) => void;
};

export function TypeForm({
  open,
  onOpenChange,
  item,
  defaultDomain = "product-category",
  onSave,
}: TypeFormProps) {
  const isEdit = Boolean(item);
  const initial = useMemo(
    () => ({
      domain: item?.domain ?? defaultDomain,
      label: item?.label ?? "",
      value: item?.value ?? "",
      active: item ? (item.active ? "active" : "inactive") : "active",
    }),
    [item, defaultDomain]
  );
  const { values, setField, dirty, saved } = useAdminFormState(
    initial,
    `${open}-${item?.id ?? "new-type"}-${defaultDomain}`
  );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!dirty) return;
    const now = todayDate();
    onSave({
      id: item?.id ?? `type-${Date.now()}`,
      domain: values.domain as AdminTypeDomain,
      label: values.label.trim(),
      value: values.value.trim(),
      active: values.active === "active",
      createdAt: item?.createdAt ?? now,
      updatedAt: now,
    });
    toastSaved(isEdit, "danh mục");
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Sửa danh mục" : "Thêm danh mục"}</DialogTitle>
          <DialogDescription>
            Form demo UI — thay đổi chỉ áp dụng trên giao diện.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="type-domain">Nhóm</Label>
            <AdminSelect
              id="type-domain"
              value={values.domain}
              onValueChange={(value) => setField("domain", value)}
              options={domainOptions}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="type-label">Tên hiển thị</Label>
            <Input
              id="type-label"
              name="label"
              value={values.label}
              onChange={(event) => setField("label", event.target.value)}
              placeholder="Ví dụ: Internet"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="type-value">Mã</Label>
            <Input
              id="type-value"
              name="value"
              value={values.value}
              onChange={(event) => setField("value", event.target.value)}
              placeholder="Ví dụ: dang-ban"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="type-active">Trạng thái</Label>
            <AdminSelect
              id="type-active"
              value={values.active}
              onValueChange={(value) => setField("active", value)}
              options={activeOptions}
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
              createLabel="Thêm danh mục"
            />
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
