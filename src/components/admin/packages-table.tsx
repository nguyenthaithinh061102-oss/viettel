"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { AdminBulkDeleteButton } from "@/components/admin/admin-bulk-delete-button";
import { AdminDeleteDialog } from "@/components/admin/admin-delete-dialog";
import { AdminListHeader } from "@/components/admin/admin-list-header";
import { AdminRowActions } from "@/components/admin/admin-row-actions";
import { AdminRowCheckbox } from "@/components/admin/admin-row-checkbox";
import { AdminSelect } from "@/components/admin/admin-select";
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
import { getPackageDisplayName, packages as rawPackages } from "@/lib/content";
import type { PackageCategory, ServicePackage } from "@/lib/content/types";
import { demoTimestamps } from "@/lib/admin-timestamps";
import { getAdminTypeOptions } from "@/lib/data";

const initialPackages: ServicePackage[] = rawPackages.map((item, index) => ({
  ...item,
  createdAt: item.createdAt ?? demoTimestamps(item.slug, index).createdAt,
  updatedAt: item.updatedAt ?? demoTimestamps(item.slug, index).updatedAt,
}));

const categoryLabel = Object.fromEntries(
  getAdminTypeOptions("package-category").map((item) => [item.value, item.label])
) as Record<PackageCategory, string>;

const categoryOptions = getAdminTypeOptions("package-category", {
  allLabel: "Tất cả",
});

type PackagesTableProps = {
  title: string;
  description: string;
};

export function PackagesTable({ title, description }: PackagesTableProps) {
  const router = useRouter();
  const [items, setItems] = useState<ServicePackage[]>(initialPackages);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirmDelete, setConfirmDelete] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      const display = getPackageDisplayName(item).toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        display.includes(q) ||
        item.price.toLowerCase().includes(q) ||
        (item.promo?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [items, query, category]);

  const allSelected = useMemo(
    () =>
      filtered.length > 0 &&
      filtered.every((item) => selected.has(item.slug)),
    [filtered, selected]
  );

  function resetFilters() {
    setQuery("");
    setCategory("all");
  }

  function toggleOne(slug: string, checked: boolean) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (checked) next.add(slug);
      else next.delete(slug);
      return next;
    });
  }

  function toggleAll(checked: boolean) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (checked) filtered.forEach((item) => next.add(item.slug));
      else filtered.forEach((item) => next.delete(item.slug));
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
            className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
            nativeButton={false}
            render={<Link href="/admin/packages/new" />}
          >
            Thêm gói
          </Button>
        }
      />

      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:max-w-xl">
          <div className="space-y-2">
            <Label htmlFor="pkg-search">Tìm kiếm</Label>
            <Input
              id="pkg-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Tên gói, giá, ưu đãi…"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="pkg-cat">Danh mục</Label>
            <AdminSelect
              id="pkg-cat"
              value={category}
              onValueChange={setCategory}
              options={categoryOptions}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">
            Hiển thị {filtered.length}/{items.length} gói cước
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
                <TableHead>Tên gói</TableHead>
                <TableHead>Danh mục</TableHead>
                <TableHead>Giá</TableHead>
                <TableHead>Ưu đãi</TableHead>
                <TableHead>Nổi bật</TableHead>
                <TableHead>Ngày tạo</TableHead>
                <TableHead>Cập nhật</TableHead>
                <TableHead className="text-right">Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={9}
                    className="text-center text-muted-foreground"
                  >
                    Không có gói cước phù hợp.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((item) => {
                  const editHref = `/admin/packages/${item.slug}/edit`;
                  return (
                    <TableRow
                      key={item.slug}
                      className="cursor-pointer"
                      onClick={() => router.push(editHref)}
                    >
                      <TableCell>
                        <AdminRowCheckbox
                          checked={selected.has(item.slug)}
                          onCheckedChange={(checked) =>
                            toggleOne(item.slug, checked)
                          }
                          aria-label={`Chọn ${getPackageDisplayName(item)}`}
                        />
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">
                          {getPackageDisplayName(item)}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {item.name} · {item.headline}
                        </div>
                      </TableCell>
                      <TableCell>{categoryLabel[item.category]}</TableCell>
                      <TableCell>{item.price}</TableCell>
                      <TableCell>{item.promo || "—"}</TableCell>
                    <TableCell>
                      {item.highlight ? (
                        <Badge>Nổi bật</Badge>
                      ) : (
                        <Badge variant="secondary">Thường</Badge>
                      )}
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-muted-foreground">
                      {item.createdAt}
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-muted-foreground">
                      {item.updatedAt}
                    </TableCell>
                    <TableCell className="text-right">
                      <AdminRowActions editHref={editHref} />
                    </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <AdminDeleteDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        description={`Bạn có chắc muốn xóa ${selected.size} gói cước đã chọn? Thao tác này chỉ áp dụng trên giao diện demo.`}
        onConfirm={() => {
          setItems((prev) => prev.filter((item) => !selected.has(item.slug)));
          setSelected(new Set());
        }}
      />
    </div>
  );
}
