"use client";

import { useMemo, useState } from "react";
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
import type { Lead } from "@/types";

const statusOptions = getAdminTypeOptions("lead-status");

type LeadFormProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item?: Lead | null;
  onSave: (item: Lead) => Promise<string | null>;
};

export function LeadForm({ open, onOpenChange, item, onSave }: LeadFormProps) {
  const isEdit = Boolean(item);
  const initial = useMemo(
    () => ({
      name: item?.name ?? "",
      phone: item?.phone ?? "",
      email: item?.email ?? "",
      packageName: item?.packageName ?? "",
      areaName: item?.areaName ?? "",
      submittedAt: item?.submittedAt ?? todayDate(),
      status: item?.status ?? "moi",
      note: item?.note ?? "",
    }),
    [item]
  );
  const { values, setField, dirty, saved } = useAdminFormState(
    initial,
    `${open}-${item?.id ?? "new-lead"}`
  );
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!dirty || pending) return;
    const now = todayDate();
    setPending(true);
    setError(null);
    const saveError = await onSave({
      id: item?.id ?? "",
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      packageName: values.packageName.trim(),
      areaName: values.areaName.trim(),
      submittedAt: values.submittedAt || now,
      status: values.status as Lead["status"],
      note: values.note.trim(),
      createdAt: item?.createdAt ?? now,
      updatedAt: now,
    });
    setPending(false);
    if (saveError) {
      setError(saveError);
      return;
    }
    toastSaved(isEdit, "khách đăng ký");
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {isEdit ? "Sửa khách đăng ký" : "Thêm khách đăng ký"}
          </DialogTitle>
          <DialogDescription>
            Cập nhật thông tin khách đăng ký tư vấn.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error ? (
            <p className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
              {error}
            </p>
          ) : null}
          <div className="space-y-2">
            <Label htmlFor="lead-name">Họ tên</Label>
            <Input
              id="lead-name"
              name="name"
              value={values.name}
              onChange={(event) => setField("name", event.target.value)}
              required
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="lead-phone">Số điện thoại</Label>
              <Input
                id="lead-phone"
                name="phone"
                type="tel"
                value={values.phone}
                onChange={(event) => setField("phone", event.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lead-email">Email</Label>
              <Input
                id="lead-email"
                name="email"
                type="email"
                value={values.email}
                onChange={(event) => setField("email", event.target.value)}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="lead-package">Gói quan tâm</Label>
            <Input
              id="lead-package"
              name="packageName"
              value={values.packageName}
              onChange={(event) => setField("packageName", event.target.value)}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="lead-area">Khu vực</Label>
              <Input
                id="lead-area"
                name="areaName"
                value={values.areaName}
                onChange={(event) => setField("areaName", event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lead-date">Ngày gửi</Label>
              <Input
                id="lead-date"
                name="submittedAt"
                type="date"
                value={values.submittedAt}
                onChange={(event) => setField("submittedAt", event.target.value)}
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="lead-status-field">Trạng thái</Label>
            <AdminSelect
              id="lead-status-field"
              value={values.status}
              onValueChange={(value) => setField("status", value)}
              options={statusOptions}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="lead-note">Ghi chú</Label>
            <Textarea
              id="lead-note"
              name="note"
              value={values.note}
              onChange={(event) => setField("note", event.target.value)}
              rows={3}
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Quay lại
            </Button>
            <AdminSubmitButton
              dirty={dirty && !pending}
              saved={saved}
              isEdit={isEdit}
              createLabel={pending ? "Đang lưu..." : "Thêm khách"}
            />
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
