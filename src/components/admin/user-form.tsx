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
import { getAdminTypeOptions } from "@/lib/data";
import type { User } from "@/types";

const roleOptions = getAdminTypeOptions("user-role");
const statusOptions = getAdminTypeOptions("user-status");

type UserFormProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item?: User | null;
  onSave: (item: User) => void;
};

export function UserForm({ open, onOpenChange, item, onSave }: UserFormProps) {
  const isEdit = Boolean(item);
  const initial = useMemo(
    () => ({
      name: item?.name ?? "",
      email: item?.email ?? "",
      role: item?.role ?? "nguoi-xem",
      status: item?.status ?? "hoat-dong",
    }),
    [item]
  );
  const { values, setField, dirty, saved } = useAdminFormState(
    initial,
    `${open}-${item?.id ?? "new-user"}`
  );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!dirty) return;
    const now = todayDate();
    onSave({
      id: item?.id ?? `user-${Date.now()}`,
      name: values.name.trim(),
      email: values.email.trim(),
      role: values.role as User["role"],
      status: values.status as User["status"],
      createdAt: item?.createdAt ?? now,
      updatedAt: now,
    });
    toastSaved(isEdit, "người dùng");
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {isEdit ? "Sửa người dùng" : "Thêm người dùng"}
          </DialogTitle>
          <DialogDescription>
            Form demo UI — thay đổi chỉ áp dụng trên giao diện.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="user-name">Họ tên</Label>
            <Input
              id="user-name"
              name="name"
              value={values.name}
              onChange={(event) => setField("name", event.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="user-email">Email</Label>
            <Input
              id="user-email"
              name="email"
              type="email"
              value={values.email}
              onChange={(event) => setField("email", event.target.value)}
              required
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="user-role-field">Vai trò</Label>
              <AdminSelect
                id="user-role-field"
                value={values.role}
                onValueChange={(value) => setField("role", value)}
                options={roleOptions}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="user-status-field">Trạng thái</Label>
              <AdminSelect
                id="user-status-field"
                value={values.status}
                onValueChange={(value) => setField("status", value)}
                options={statusOptions}
              />
            </div>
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
              createLabel="Thêm người dùng"
            />
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
