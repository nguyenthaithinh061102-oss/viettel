"use client";

import { useMemo, useState } from "react";
import { AdminBulkDeleteButton } from "@/components/admin/admin-bulk-delete-button";
import { AdminDeleteDialog } from "@/components/admin/admin-delete-dialog";
import { AdminListHeader } from "@/components/admin/admin-list-header";
import { AdminRowActions } from "@/components/admin/admin-row-actions";
import { AdminRowCheckbox } from "@/components/admin/admin-row-checkbox";
import { AdminSelect } from "@/components/admin/admin-select";
import { AdminStatusSelect } from "@/components/admin/admin-status-select";
import { UserForm } from "@/components/admin/user-form";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { todayDate } from "@/lib/admin-timestamps";
import { getAdminTypeOptions, users as initialUsers } from "@/lib/data";
import type { User } from "@/types";

const roleLabel = Object.fromEntries(
  getAdminTypeOptions("user-role").map((item) => [item.value, item.label])
) as Record<User["role"], string>;

const roleOptions = getAdminTypeOptions("user-role", { allLabel: "Tất cả" });
const statusFilterOptions = getAdminTypeOptions("user-status", {
  allLabel: "Tất cả",
});
const userStatusOptions = getAdminTypeOptions("user-status");

type UsersTableProps = {
  title: string;
  description: string;
};

export function UsersTable({ title, description }: UsersTableProps) {
  const [items, setItems] = useState(initialUsers);
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("all");
  const [status, setStatus] = useState("all");
  const [editing, setEditing] = useState<User | null>(null);
  const [creating, setCreating] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirmDelete, setConfirmDelete] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((user) => {
      if (role !== "all" && user.role !== role) return false;
      if (status !== "all" && user.status !== status) return false;
      if (!q) return true;
      return (
        user.name.toLowerCase().includes(q) ||
        user.email.toLowerCase().includes(q)
      );
    });
  }, [items, query, role, status]);

  const allSelected = useMemo(
    () =>
      filtered.length > 0 && filtered.every((item) => selected.has(item.id)),
    [filtered, selected]
  );

  function resetFilters() {
    setQuery("");
    setRole("all");
    setStatus("all");
  }

  function openEdit(user: User) {
    setCreating(false);
    setEditing(user);
  }

  function toggleOne(id: string, checked: boolean) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  function toggleAll(checked: boolean) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (checked) filtered.forEach((item) => next.add(item.id));
      else filtered.forEach((item) => next.delete(item.id));
      return next;
    });
  }

  return (
    <div className="space-y-6">
      <AdminListHeader
        title={title}
        description={description}
        action={
          <Button
            type="button"
            className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
            onClick={() => {
              setEditing(null);
              setCreating(true);
            }}
          >
            Thêm người dùng
          </Button>
        }
      />

      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:max-w-3xl">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="user-search">Tìm kiếm</Label>
            <Input
              id="user-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Họ tên hoặc email…"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="user-role">Vai trò</Label>
            <AdminSelect
              id="user-role"
              value={role}
              onValueChange={setRole}
              options={roleOptions}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="user-status">Trạng thái</Label>
            <AdminSelect
              id="user-status"
              value={status}
              onValueChange={setStatus}
              options={statusFilterOptions}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">
            Hiển thị {filtered.length}/{items.length} người dùng
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <AdminBulkDeleteButton
              count={selected.size}
              onClick={() => setConfirmDelete(true)}
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={resetFilters}
            >
              Xóa bộ lọc
            </Button>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl ring-1 ring-foreground/10">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10">
                  <Checkbox
                    checked={allSelected}
                    onCheckedChange={(checked) => toggleAll(Boolean(checked))}
                    aria-label="Chọn tất cả"
                    disabled={filtered.length === 0}
                  />
                </TableHead>
                <TableHead>Họ tên</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Vai trò</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead className="hidden md:table-cell">Ngày tạo</TableHead>
                <TableHead className="hidden md:table-cell">Cập nhật</TableHead>
                <TableHead className="text-right">Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={8}
                    className="text-center text-muted-foreground"
                  >
                    Không có người dùng phù hợp.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <AdminRowCheckbox
                        checked={selected.has(user.id)}
                        onCheckedChange={(checked) =>
                          toggleOne(user.id, checked)
                        }
                        aria-label={`Chọn ${user.name}`}
                      />
                    </TableCell>
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{roleLabel[user.role]}</TableCell>
                    <TableCell>
                      <AdminStatusSelect
                        value={user.status}
                        options={userStatusOptions}
                        activeValue="hoat-dong"
                        aria-label={`Trạng thái ${user.name}`}
                        onValueChange={(next) => {
                          setItems((prev) =>
                            prev.map((row) =>
                              row.id === user.id
                                ? {
                                    ...row,
                                    status: next as User["status"],
                                    updatedAt: todayDate(),
                                  }
                                : row
                            )
                          );
                        }}
                      />
                    </TableCell>
                    <TableCell className="hidden whitespace-nowrap text-muted-foreground md:table-cell">
                      {user.createdAt}
                    </TableCell>
                    <TableCell className="hidden whitespace-nowrap text-muted-foreground md:table-cell">
                      {user.updatedAt}
                    </TableCell>
                    <TableCell className="text-right">
                      <AdminRowActions onEdit={() => openEdit(user)} />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <UserForm
        open={creating || Boolean(editing)}
        onOpenChange={(open) => {
          if (!open) {
            setCreating(false);
            setEditing(null);
          }
        }}
        item={editing}
        onSave={(next) => {
          setItems((prev) => {
            const index = prev.findIndex((row) => row.id === next.id);
            if (index === -1) return [next, ...prev];
            const copy = [...prev];
            copy[index] = next;
            return copy;
          });
        }}
      />

      <AdminDeleteDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        description={`Bạn có chắc muốn xóa ${selected.size} người dùng đã chọn? Không thể hoàn tác trên danh sách hiện tại.`}
        onConfirm={() => {
          setItems((prev) => prev.filter((item) => !selected.has(item.id)));
          if (editing && selected.has(editing.id)) setEditing(null);
          setSelected(new Set());
        }}
      />
    </div>
  );
}
