"use client";

import { useMemo, useState } from "react";
import { AdminBulkDeleteButton } from "@/components/admin/admin-bulk-delete-button";
import { AdminDeleteDialog } from "@/components/admin/admin-delete-dialog";
import { AdminListHeader } from "@/components/admin/admin-list-header";
import { AdminRowActions } from "@/components/admin/admin-row-actions";
import { AdminRowCheckbox } from "@/components/admin/admin-row-checkbox";
import { AdminSelect } from "@/components/admin/admin-select";
import { AdminStatusSelect } from "@/components/admin/admin-status-select";
import { TypeForm } from "@/components/admin/type-form";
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
import {
  adminTypeDomainLabel,
  adminTypes as initialAdminTypes,
} from "@/lib/data";
import type { AdminType, AdminTypeDomain } from "@/types";

const domainFilterOptions = [
  { value: "all", label: "Tất cả nhóm" },
  ...(
    Object.entries(adminTypeDomainLabel) as [AdminTypeDomain, string][]
  ).map(([value, label]) => ({ value, label })),
];

const activeFilterOptions = [
  { value: "all", label: "Tất cả" },
  { value: "active", label: "Đang dùng" },
  { value: "inactive", label: "Ẩn" },
];

const activeStatusOptions = [
  { value: "1", label: "Đang dùng" },
  { value: "0", label: "Ẩn" },
];

type TypesTableProps = {
  title: string;
  description: string;
};

export function TypesTable({ title, description }: TypesTableProps) {
  const [items, setItems] = useState(initialAdminTypes);
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState("all");
  const [active, setActive] = useState("all");
  const [editing, setEditing] = useState<AdminType | null>(null);
  const [creating, setCreating] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirmDelete, setConfirmDelete] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (domain !== "all" && item.domain !== domain) return false;
      if (active === "active" && !item.active) return false;
      if (active === "inactive" && item.active) return false;
      if (!q) return true;
      return (
        item.label.toLowerCase().includes(q) ||
        item.value.toLowerCase().includes(q) ||
        adminTypeDomainLabel[item.domain].toLowerCase().includes(q)
      );
    });
  }, [items, query, domain, active]);

  const allSelected = useMemo(
    () =>
      filtered.length > 0 && filtered.every((item) => selected.has(item.id)),
    [filtered, selected]
  );

  function openEdit(item: AdminType) {
    setCreating(false);
    setEditing(item);
  }

  function resetFilters() {
    setQuery("");
    setDomain("all");
    setActive("all");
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
            Thêm danh mục
          </Button>
        }
      />

      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:max-w-3xl">
          <div className="space-y-2">
            <Label htmlFor="type-search">Tìm kiếm</Label>
            <Input
              id="type-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Tên, mã, nhóm…"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="type-domain-filter">Nhóm</Label>
            <AdminSelect
              id="type-domain-filter"
              value={domain}
              onValueChange={setDomain}
              options={domainFilterOptions}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="type-active-filter">Trạng thái</Label>
            <AdminSelect
              id="type-active-filter"
              value={active}
              onValueChange={setActive}
              options={activeFilterOptions}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">
            Hiển thị {filtered.length}/{items.length} danh mục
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

        <div className="overflow-x-auto rounded-xl ring-1 ring-foreground/10">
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
                <TableHead>Tên hiển thị</TableHead>
                <TableHead>Mã</TableHead>
                <TableHead>Nhóm</TableHead>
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
                    Không có danh mục phù hợp.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <AdminRowCheckbox
                        checked={selected.has(item.id)}
                        onCheckedChange={(checked) =>
                          toggleOne(item.id, checked)
                        }
                        aria-label={`Chọn ${item.label}`}
                      />
                    </TableCell>
                    <TableCell className="font-medium">{item.label}</TableCell>
                    <TableCell className="font-mono text-xs">{item.value}</TableCell>
                    <TableCell>{adminTypeDomainLabel[item.domain]}</TableCell>
                    <TableCell>
                      <AdminStatusSelect
                        value={item.active ? "1" : "0"}
                        options={activeStatusOptions}
                        activeValue="1"
                        aria-label={`Trạng thái ${item.label}`}
                        onValueChange={(next) => {
                          setItems((prev) =>
                            prev.map((row) =>
                              row.id === item.id
                                ? {
                                    ...row,
                                    active: next === "1",
                                    updatedAt: todayDate(),
                                  }
                                : row
                            )
                          );
                        }}
                      />
                    </TableCell>
                  <TableCell className="hidden whitespace-nowrap text-muted-foreground md:table-cell">
                    {item.createdAt}
                  </TableCell>
                  <TableCell className="hidden whitespace-nowrap text-muted-foreground md:table-cell">
                    {item.updatedAt}
                  </TableCell>
                  <TableCell className="text-right">
                    <AdminRowActions onEdit={() => openEdit(item)} />
                  </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <TypeForm
        open={creating || Boolean(editing)}
        onOpenChange={(open) => {
          if (!open) {
            setCreating(false);
            setEditing(null);
          }
        }}
        item={editing}
        defaultDomain={
          domain !== "all" ? (domain as AdminTypeDomain) : "product-category"
        }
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
        description={`Bạn có chắc muốn xóa ${selected.size} danh mục đã chọn? Không thể hoàn tác trên danh sách hiện tại.`}
        onConfirm={() => {
          setItems((prev) => prev.filter((item) => !selected.has(item.id)));
          if (editing && selected.has(editing.id)) setEditing(null);
          setSelected(new Set());
        }}
      />
    </div>
  );
}
