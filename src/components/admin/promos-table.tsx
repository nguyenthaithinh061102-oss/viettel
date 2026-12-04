"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ExternalLink, Trash2 } from "lucide-react";
import { useAdminAccess } from "@/components/admin/admin-access";
import { AdminBulkDeleteButton } from "@/components/admin/admin-bulk-delete-button";
import { AdminDeleteDialog } from "@/components/admin/admin-delete-dialog";
import { AdminListHeader } from "@/components/admin/admin-list-header";
import { AdminRowActions } from "@/components/admin/admin-row-actions";
import { AdminRowCheckbox, AdminSelectHead } from "@/components/admin/admin-row-checkbox";
import { AdminSelect } from "@/components/admin/admin-select";
import { AdminSortHead } from "@/components/admin/admin-sort-head";
import { AdminThumb } from "@/components/admin/admin-thumb";
import { toast } from "@/components/admin/admin-toast";
import { PromoForm } from "@/components/admin/promo-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { sortRows, useAdminSort } from "@/lib/admin-sort";
import { getAdminTypeOptions } from "@/lib/data";
import {
  deleteAdminPromos,
  loadAdminPromos,
  saveAdminPromo,
} from "@/lib/promo-edits";
import type { AdminPromo, AdminPromoGroup } from "@/types";

const groupLabel = Object.fromEntries(
  getAdminTypeOptions("promo-group").map((item) => [item.value, item.label])
) as Record<AdminPromoGroup, string>;

const groupOptions = getAdminTypeOptions("promo-group", {
  allLabel: "Tất cả",
});

function publicPromoHref(item: AdminPromo) {
  return `/internet#uu-dai-item-${encodeURIComponent(item.id)}`;
}

type PromosTableProps = {
  title: string;
  description: string;
};

export function PromosTable({ title, description }: PromosTableProps) {
  const { canEdit } = useAdminAccess();
  const [items, setItems] = useState<AdminPromo[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("all");
  const [editing, setEditing] = useState<AdminPromo | null>(null);
  const [creating, setCreating] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    let mounted = true;
    loadAdminPromos().then(({ items: next, error }) => {
      if (!mounted) return;
      setLoadError(error);
      setItems(next);
    });
    return () => {
      mounted = false;
    };
  }, []);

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

  const sort = useAdminSort("title");
  const sorted = useMemo(
    () =>
      sortRows(filtered, sort.direction, (item) => {
        switch (sort.key) {
          case "description":
            return item.description;
          case "group":
            return groupLabel[item.group] ?? item.group;
          case "createdAt":
            return item.createdAt;
          case "updatedAt":
            return item.updatedAt;
          default:
            return item.title;
        }
      }),
    [filtered, sort.direction, sort.key]
  );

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
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              nativeButton={false}
              render={
                <Link href="/internet#uu-dai" target="_blank" rel="noopener noreferrer" />
              }
            >
              <ExternalLink className="size-4" />
              Xem trên web
            </Button>
            {canEdit ? (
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
            ) : null}
          </div>
        }
      />

      {loadError ? (
        <p className="rounded-xl bg-white p-4 text-sm text-[#ee0033] ring-1 ring-[#ee0033]/20">
          {loadError}
        </p>
      ) : null}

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

        <div className="min-w-0 overflow-hidden rounded-xl ring-1 ring-foreground/10">
          <Table>
            <TableHeader>
              <TableRow>
                <AdminSelectHead
                  checked={allSelected}
                  disabled={filtered.length === 0}
                  onCheckedChange={toggleAll}
                />
                <TableHead className="w-14">Ảnh</TableHead>
                <AdminSortHead label="Tiêu đề" column="title" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Mô tả" column="description" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Nhóm" column="group" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Ngày tạo" column="createdAt" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} className="hidden md:table-cell" />
                <AdminSortHead label="Cập nhật" column="updatedAt" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} className="hidden md:table-cell" />
                <TableHead className="text-right whitespace-nowrap">Thao tác</TableHead>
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
                sorted.map((item) => (
                  <TableRow key={item.id}>
                    <AdminRowCheckbox
                      checked={selected.has(item.id)}
                      onCheckedChange={(checked) =>
                        toggleOne(item.id, checked)
                      }
                      aria-label={`Chọn ${item.title}`}
                    />
                    <TableCell>
                      <AdminThumb src={item.imageUrl} alt={item.title} />
                    </TableCell>
                    <TableCell className="font-medium">{item.title}</TableCell>
                    <TableCell className="text-muted-foreground">
                      <p className="max-w-[15rem] truncate" title={item.description}>
                        {item.description}
                      </p>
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
                  <TableCell className="whitespace-nowrap text-right">
                    <div className="inline-flex items-center justify-end gap-1">
                      <Button
                        variant="outline"
                        size="sm"
                        nativeButton={false}
                        render={
                          <Link
                            href={publicPromoHref(item)}
                            target="_blank"
                            rel="noopener noreferrer"
                          />
                        }
                        title={`Mở nhóm ${groupLabel[item.group]} trên trang Internet`}
                      >
                        <ExternalLink className="size-4" />
                        Xem trên web
                      </Button>
                      <AdminRowActions onEdit={() => openEdit(item)} />
                      {canEdit ? (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          aria-label="Xóa ưu đãi"
                          onClick={() => {
                            setSelected(new Set([item.id]));
                            setConfirmDelete(true);
                          }}
                        >
                          <Trash2 className="size-4 text-[#ee0033]" />
                        </Button>
                      ) : null}
                    </div>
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
        onSave={async (next) => {
          const saved = await saveAdminPromo(next, editing?.group);
          if (saved.error) {
            return saved.error.message;
          }
          const loaded = await loadAdminPromos();
          if (loaded.error) return loaded.error;
          setItems(loaded.items);
          return null;
        }}
      />

      <AdminDeleteDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        description={`Bạn có chắc muốn xóa ${selected.size} ưu đãi đã chọn? Ưu đãi sẽ được gỡ khỏi website.`}
        successTitle="Đã xóa ưu đãi"
        successDescription="Ưu đãi đã được gỡ khỏi trang Internet."
        onConfirm={async () => {
          const picked = items.filter((item) => selected.has(item.id));
          const result = await deleteAdminPromos(picked);
          if (result.error) {
            toast({
              title: "Chưa xóa được ưu đãi",
              description: result.error.message,
              tone: "destructive",
            });
            return false;
          }
          const loaded = await loadAdminPromos();
          if (loaded.error) {
            toast({
              title: "Đã xóa nhưng chưa tải lại danh sách",
              description: loaded.error,
              tone: "destructive",
            });
            return false;
          }
          setItems(loaded.items);
          if (editing && selected.has(editing.id)) setEditing(null);
          setSelected(new Set());
          return true;
        }}
      />
    </div>
  );
}
