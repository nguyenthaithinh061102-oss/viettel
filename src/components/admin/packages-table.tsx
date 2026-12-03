"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ExternalLink, Trash2 } from "lucide-react";
import { AdminBulkDeleteButton } from "@/components/admin/admin-bulk-delete-button";
import { AdminDeleteDialog } from "@/components/admin/admin-delete-dialog";
import { AdminListHeader } from "@/components/admin/admin-list-header";
import { AdminRowActions } from "@/components/admin/admin-row-actions";
import { AdminRowCheckbox } from "@/components/admin/admin-row-checkbox";
import { AdminSelect } from "@/components/admin/admin-select";
import { AdminStatusSelect } from "@/components/admin/admin-status-select";
import { AdminSortHead } from "@/components/admin/admin-sort-head";
import { AdminThumb } from "@/components/admin/admin-thumb";
import { toast } from "@/components/admin/admin-toast";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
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
import { demoImageUrl, demoTimestamps, todayDate } from "@/lib/admin-timestamps";
import { getAdminTypeOptions } from "@/lib/data";
import { priceSortValue, sortRows, useAdminSort } from "@/lib/admin-sort";
import { ensureStoredPromos } from "@/lib/promo-edits";
import {
  applyPackageEdit,
  fetchPackageEdits,
  hidePackageEdits,
  packageEditErrorMessage,
  seedCatalogPackageEdits,
  type PackageEdit,
} from "@/lib/package-edits";

const highlightOptions = [
  { value: "1", label: "Nổi bật" },
  { value: "0", label: "Thường" },
];

const initialPackages: ServicePackage[] = rawPackages.map((item, index) => {
  const dates = demoTimestamps(item.slug, index);
  return {
    ...item,
    imageUrl: item.imageUrl ?? demoImageUrl(item.category || item.slug),
    createdAt: item.createdAt ?? dates.createdAt,
    updatedAt: item.updatedAt ?? dates.updatedAt,
  };
});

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

type PackagesTableProps = {
  title: string;
  description: string;
};

export function PackagesTable({ title, description }: PackagesTableProps) {
  const [items, setItems] = useState<ServicePackage[]>(initialPackages);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function load() {
      const seeded = await seedCatalogPackageEdits();
      if (!mounted) return;
      if (seeded.error) {
        setError(packageEditErrorMessage(seeded.error));
        setLoading(false);
        return;
      }

      const { data, error: fetchError } = await fetchPackageEdits();
      if (!mounted) return;
      if (fetchError) {
        setError(packageEditErrorMessage(fetchError));
        setLoading(false);
        return;
      }

      const edits = new Map(
        ((data ?? []) as PackageEdit[]).map((row) => [row.slug, row])
      );
      void ensureStoredPromos([...edits.values()]);
      setItems(
        rawPackages.flatMap((item, index) => {
          const edit = edits.get(item.slug);
          if (edit?.details?.hidden) return [];
          const merged = applyPackageEdit(item, edit);
          const demo = demoTimestamps(item.slug, index);
          return [
            {
              ...merged,
              createdAt: demo.createdAt,
              updatedAt: edit?.updated_at
                ? new Date(edit.updated_at).toLocaleString("vi-VN")
                : demo.updatedAt,
            },
          ];
        })
      );
      if (seeded.inserted > 0) {
        setNotice(`Đã lưu ${seeded.inserted} gói cước vào database.`);
      }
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
            <Button
              className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
              nativeButton={false}
              render={<Link href="/admin/packages/new" />}
            >
              Thêm gói
            </Button>
          </div>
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
            {loading
              ? "Đang đồng bộ gói cước với database…"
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

        {notice ? (
          <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
            {notice}
          </p>
        ) : null}
        {error ? (
          <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
            {error}
          </p>
        ) : null}
        {loading ? <Skeleton className="h-40 w-full" /> : null}
        {!loading ? (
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
                <AdminSortHead label="Tên gói" column="name" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Danh mục" column="category" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Giá" column="price" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Ưu đãi" column="promo" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Nổi bật" column="highlight" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Ngày tạo" column="createdAt" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} className="hidden md:table-cell" />
                <AdminSortHead label="Cập nhật" column="updatedAt" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} className="hidden md:table-cell" />
                <TableHead className="text-right">Thao tác</TableHead>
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
                  const editHref = `/admin/packages/${item.slug}/edit`;
                  return (
                    <TableRow key={item.slug}>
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
                        <AdminThumb
                          src={item.imageUrl}
                          alt={getPackageDisplayName(item)}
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
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          nativeButton={false}
                          render={
                            <Link
                              href={`/goi-cuoc/${item.slug}`}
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
        onConfirm={() => {
          const slugs = Array.from(selected);
          void hidePackageEdits(slugs).then((result) => {
            if (result.error) {
              toast({
                title: "Chưa xóa được gói cước",
                description: packageEditErrorMessage(result.error),
                tone: "destructive",
              });
              return;
            }
            setItems((prev) => prev.filter((item) => !selected.has(item.slug)));
            setSelected(new Set());
          });
        }}
      />
    </div>
  );
}
