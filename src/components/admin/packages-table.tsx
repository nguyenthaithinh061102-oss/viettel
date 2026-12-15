"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ExternalLink, Trash2 } from "lucide-react";
import { useAdminAccess } from "@/components/admin/admin-access";
import { AdminBulkDeleteButton } from "@/components/admin/admin-bulk-delete-button";
import { AdminDeleteDialog } from "@/components/admin/admin-delete-dialog";
import { AdminListHeader } from "@/components/admin/admin-list-header";
import { AdminRowActions } from "@/components/admin/admin-row-actions";
import { AdminRowCheckbox, AdminSelectHead } from "@/components/admin/admin-row-checkbox";
import { AdminSelect } from "@/components/admin/admin-select";
import { AdminStatusSelect } from "@/components/admin/admin-status-select";
import { AdminSortHead } from "@/components/admin/admin-sort-head";
import { AdminThumb } from "@/components/admin/admin-thumb";
import { toast } from "@/components/admin/admin-toast";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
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
import { getPackageDisplayName } from "@/lib/content";
import {
  isUploadedPackageImage,
  packageSignatureUrl,
} from "@/lib/content/promo-images";
import type { PackageCategory, ServicePackage } from "@/lib/content/types";
import { todayDate } from "@/lib/admin-timestamps";
import { getAdminTypeOptions } from "@/lib/data";
import { priceSortValue, sortRows, useAdminSort } from "@/lib/admin-sort";
import {
  fetchPackageEdits,
  deletePackageEdits,
  packageEditErrorMessage,
  packageFromStoredEdit,
  type PackageEdit,
} from "@/lib/package-edits";
import { formatAdminPrice } from "@/lib/money";

const highlightOptions = [
  { value: "1", label: "Nổi bật" },
  { value: "0", label: "Thường" },
];

const categoryLabel = Object.fromEntries(
  getAdminTypeOptions("package-category").map((item) => [item.value, item.label])
) as Record<PackageCategory, string>;

const categoryOptions = getAdminTypeOptions("package-category", {
  allLabel: "Tất cả",
});

function publicPackagesHref(category: string) {
  if (category === "truyen-hinh") return "/truyen-hinh";
  if (category === "camera") return "/camera";
  return "/internet";
}

function publicPackageHref(slug: string, category: string) {
  const base =
    category === "truyen-hinh"
      ? "/truyen-hinh"
      : category === "camera"
        ? "/camera"
        : "/internet";
  return `${base}/xem?slug=${encodeURIComponent(slug)}`;
}

type PackagesTableProps = {
  title: string;
  description: string;
};

export function PackagesTable({ title, description }: PackagesTableProps) {
  const { canEdit } = useAdminAccess();
  const [items, setItems] = useState<ServicePackage[]>([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function load() {
      const { data, error: fetchError } = await fetchPackageEdits();
      if (!mounted) return;
      if (fetchError) {
        setError(packageEditErrorMessage(fetchError));
        setLoading(false);
        return;
      }

      setItems(
        ((data ?? []) as PackageEdit[]).flatMap((edit) => {
          const item = packageFromStoredEdit(edit);
          if (!item) return [];
          const updatedAt = edit.updated_at
            ? new Date(edit.updated_at).toLocaleString("vi-VN")
            : "";
          return [{ ...item, createdAt: updatedAt, updatedAt }];
        })
      );
      setLoading(false);
    }

    void load();
    return () => {
      mounted = false;
    };
  }, []);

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

  const sort = useAdminSort("name");
  const sorted = useMemo(
    () =>
      sortRows(filtered, sort.direction, (item) => {
        switch (sort.key) {
          case "category":
            return categoryLabel[item.category] ?? item.category;
          case "price":
            return priceSortValue(item.price);
          case "promo":
            return item.promo ?? "";
          case "highlight":
            return item.highlight ? 1 : 0;
          case "createdAt":
            return item.createdAt ?? "";
          case "updatedAt":
            return item.updatedAt ?? "";
          default:
            return getPackageDisplayName(item);
        }
      }),
    [filtered, sort.direction, sort.key]
  );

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
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              nativeButton={false}
              render={
                <Link
                  href={publicPackagesHref(category)}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <ExternalLink className="size-4" />
              Xem trên web
            </Button>
            {canEdit ? (
              <Button
                className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
                nativeButton={false}
                render={<Link href="/admin/packages/new" />}
              >
                Thêm gói
              </Button>
            ) : null}
          </div>
        }
      />

      <div className="space-y-4">
        <div className="flex flex-wrap items-end gap-3">
          <div className="w-full space-y-2 sm:w-72">
            <Label htmlFor="pkg-search">Tìm kiếm</Label>
            <Input
              id="pkg-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Tên gói, giá, ưu đãi…"
            />
          </div>
          <div className="w-full space-y-2 sm:w-44">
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
            {loading
              ? "Đang tải danh sách gói cước…"
              : `Hiển thị ${filtered.length}/${items.length} gói cước`}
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

        {error ? (
          <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
            {error}
          </p>
        ) : null}
        {loading ? <Skeleton className="h-40 w-full" /> : null}
        {!loading ? (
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
                <AdminSortHead label="Tên gói" column="name" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Danh mục" column="category" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Giá" column="price" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Ưu đãi" column="promo" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Nổi bật" column="highlight" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Ngày tạo" column="createdAt" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} className="hidden md:table-cell" />
                <AdminSortHead label="Cập nhật" column="updatedAt" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} className="hidden md:table-cell" />
                <TableHead className="whitespace-nowrap text-right">Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={10}
                    className="text-center text-muted-foreground"
                  >
                    Không có gói cước phù hợp.
                  </TableCell>
                </TableRow>
              ) : (
                sorted.map((item) => {
                  const editHref = `/admin/packages/edit?slug=${encodeURIComponent(item.slug)}`;
                  const uploaded = isUploadedPackageImage(item.imageUrl);
                  const thumb = uploaded
                    ? item.imageUrl
                    : packageSignatureUrl(item);
                  return (
                    <TableRow key={item.slug}>
                      <AdminRowCheckbox
                        checked={selected.has(item.slug)}
                        onCheckedChange={(checked) =>
                          toggleOne(item.slug, checked)
                        }
                        aria-label={`Chọn ${getPackageDisplayName(item)}`}
                      />
                      <TableCell>
                        <AdminThumb
                          src={thumb}
                          alt={getPackageDisplayName(item)}
                          fit={
                            thumb?.startsWith("/images/signatures/")
                              ? "contain"
                              : "cover"
                          }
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
                      <TableCell>{formatAdminPrice(item.price)}</TableCell>
                      <TableCell>{item.promo || "—"}</TableCell>
                      <TableCell>
                        <AdminStatusSelect
                          value={item.highlight ? "1" : "0"}
                          options={highlightOptions}
                          activeValue="1"
                          aria-label={`Nổi bật ${getPackageDisplayName(item)}`}
                          onValueChange={(next) => {
                            setItems((prev) =>
                              prev.map((row) =>
                                row.slug === item.slug
                                  ? {
                                      ...row,
                                      highlight: next === "1",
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
                    <TableCell className="whitespace-nowrap text-right">
                      <div className="inline-flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          nativeButton={false}
                          render={
                            <Link
                              href={publicPackageHref(item.slug, item.category)}
                              target="_blank"
                              rel="noopener noreferrer"
                            />
                          }
                          aria-label="Xem trên web"
                          title="Xem trên web"
                          onClick={(event) => event.stopPropagation()}
                        >
                          <ExternalLink className="size-4" />
                        </Button>
                        <AdminRowActions editHref={editHref} />
                        {canEdit ? (
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            aria-label="Xóa gói cước"
                            onClick={() => {
                              setSelected(new Set([item.slug]));
                              setConfirmDelete(true);
                            }}
                          >
                            <Trash2 className="size-4 text-[#ee0033]" />
                          </Button>
                        ) : null}
                      </div>
                    </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
        ) : null}
      </div>

      <AdminDeleteDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        description={`Xóa ${selected.size} gói đã chọn khỏi danh sách và trang web.`}
        successTitle={`Đã xóa thành công ${selected.size} gói cước`}
        successDescription={
          selected.size === 1
            ? "1 gói đã được gỡ khỏi danh sách và trang web."
            : `${selected.size} gói đã được gỡ khỏi danh sách và trang web.`
        }
        onConfirm={async () => {
          const slugs = Array.from(selected);
          const result = await deletePackageEdits(slugs);
          if (result.error) {
            toast({
              title: "Chưa xóa được gói cước",
              description: packageEditErrorMessage(result.error),
              tone: "destructive",
            });
            return false;
          }
          setItems((prev) => prev.filter((item) => !slugs.includes(item.slug)));
          setSelected(new Set());
          return true;
        }}
      />
    </div>
  );
}
