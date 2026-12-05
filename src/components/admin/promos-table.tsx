"use client";

import { useMemo, useState } from "react";
import { AdminBulkDeleteButton } from "@/components/admin/admin-bulk-delete-button";
import { AdminDeleteDialog } from "@/components/admin/admin-delete-dialog";
import { AdminListHeader } from "@/components/admin/admin-list-header";
import { AdminRowActions } from "@/components/admin/admin-row-actions";
import { AdminRowCheckbox } from "@/components/admin/admin-row-checkbox";
import { AdminSelect } from "@/components/admin/admin-select";
import { AdminThumb } from "@/components/admin/admin-thumb";
import { PromoForm } from "@/components/admin/promo-form";
import { Badge } from "@/components/ui/badge";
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
import {
  businessInstallPromos,
  wifi6InstallPromos,
  wifi7InstallPromos,
} from "@/lib/content";
import { demoImageUrl, demoTimestamps } from "@/lib/admin-timestamps";
import { getAdminTypeOptions } from "@/lib/data";
import type { AdminPromo, AdminPromoGroup } from "@/types";

const groupLabel = Object.fromEntries(
  getAdminTypeOptions("promo-group").map((item) => [item.value, item.label])
) as Record<AdminPromoGroup, string>;

const initialPromos: AdminPromo[] = [
  ...wifi6InstallPromos.map((item, index) => ({
    ...item,
    group: "wifi-6" as const,
    imageUrl: demoImageUrl(item.id),
    ...demoTimestamps(item.id, index),
  })),
  ...wifi7InstallPromos.map((item, index) => {
    const id = `wifi7-${item.id}`;
    return {
      ...item,
      id,
      group: "wifi-7" as const,
      imageUrl: demoImageUrl(id),
      ...demoTimestamps(id, index),
    };
  }),
  ...businessInstallPromos.map((item, index) => {
    const id = `biz-${item.id}`;
    return {
      ...item,
      id,
      group: "doanh-nghiep" as const,
      imageUrl: demoImageUrl(id),
      ...demoTimestamps(id, index),
    };
  }),
];

const groupOptions = getAdminTypeOptions("promo-group", {
  allLabel: "Tất cả",
});

type PromosTableProps = {
  title: string;
  description: string;
};

export function PromosTable({ title, description }: PromosTableProps) {
  const [items, setItems] = useState(initialPromos);
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("all");
  const [editing, setEditing] = useState<AdminPromo | null>(null);
  const [creating, setCreating] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirmDelete, setConfirmDelete] = useState(false);

  function openEdit(item: AdminPromo) {
    setCreating(false);
    setEditing(item);
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (group !== "all" && item.group !== group) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [items, query, group]);

  const allSelected = useMemo(
    () =>
      filtered.length > 0 && filtered.every((item) => selected.has(item.id)),
    [filtered, selected]
  );

  function resetFilters() {
    setQuery("");
    setGroup("all");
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
            Thêm ưu đãi
          </Button>
        }
      />

      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:max-w-xl">
          <div className="space-y-2">
            <Label htmlFor="promo-search">Tìm kiếm</Label>
            <Input
              id="promo-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Tiêu đề hoặc mô tả…"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="promo-group-filter">Nhóm</Label>
            <AdminSelect
              id="promo-group-filter"
              value={group}
              onValueChange={setGroup}
              options={groupOptions}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">
            Hiển thị {filtered.length}/{items.length} ưu đãi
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
                <TableHead className="w-14">Ảnh</TableHead>
                <TableHead>Tiêu đề</TableHead>
                <TableHead>Mô tả</TableHead>
                <TableHead>Nhóm</TableHead>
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
                    Không có ưu đãi phù hợp.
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
                        aria-label={`Chọn ${item.title}`}
                      />
                    </TableCell>
                    <TableCell>
                      <AdminThumb src={item.imageUrl} alt={item.title} />
                    </TableCell>
                    <TableCell className="font-medium">{item.title}</TableCell>
                    <TableCell className="max-w-md text-muted-foreground">
                      {item.description}
                    </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{groupLabel[item.group]}</Badge>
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

      <PromoForm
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
        description={`Bạn có chắc muốn xóa ${selected.size} ưu đãi đã chọn? Không thể hoàn tác trên danh sách hiện tại.`}
        onConfirm={() => {
          setItems((prev) => prev.filter((item) => !selected.has(item.id)));
          if (editing && selected.has(editing.id)) setEditing(null);
          setSelected(new Set());
        }}
      />
    </div>
  );
}
