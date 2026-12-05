"use client";

import { useEffect, useMemo, useState } from "react";
import { Trash2 } from "lucide-react";
import { useAdminAccess } from "@/components/admin/admin-access";
import { AdminBulkDeleteButton } from "@/components/admin/admin-bulk-delete-button";
import { AdminDeleteDialog } from "@/components/admin/admin-delete-dialog";
import { AdminListHeader } from "@/components/admin/admin-list-header";
import { AdminRowActions } from "@/components/admin/admin-row-actions";
import { AdminRowCheckbox, AdminSelectHead } from "@/components/admin/admin-row-checkbox";
import { AdminSelect } from "@/components/admin/admin-select";
import { AdminSortHead } from "@/components/admin/admin-sort-head";
import { AdminStatusSelect } from "@/components/admin/admin-status-select";
import { AdminThumb } from "@/components/admin/admin-thumb";
import { ProductForm } from "@/components/admin/product-form";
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
import { todayDate } from "@/lib/admin-timestamps";
import { priceSortValue, sortRows, useAdminSort } from "@/lib/admin-sort";
import { getAdminTypeOptions } from "@/lib/data";
import {
  createProduct,
  deleteProduct,
  fetchProducts,
  productCategoryLabel,
  productErrorMessage,
  updateProduct,
  type ProductRow,
  type ProductStatus,
} from "@/lib/products";
import { toast } from "@/components/admin/admin-toast";
import { formatAdminPrice } from "@/lib/money";
import type { Product } from "@/types";

const statusFilterOptions = getAdminTypeOptions("product-status", {
  allLabel: "Tất cả",
});
const productStatusOptions = getAdminTypeOptions("product-status");
const productStatusLabel = Object.fromEntries(
  productStatusOptions.map((option) => [option.value, option.label])
);

type ProductsTableProps = {
  title: string;
  description: string;
};

function fromDbStatus(status: ProductStatus): Product["status"] {
  if (status === "draft") return "nhap";
  if (status === "archived") return "luu-tru";
  return "dang-ban";
}

function toDbStatus(status: Product["status"]): ProductStatus {
  if (status === "nhap") return "draft";
  if (status === "luu-tru") return "archived";
  return "active";
}

function toProduct(row: ProductRow): Product {
  const createdAt = row.created_at
    ? new Date(row.created_at).toLocaleDateString("vi-VN")
    : "—";
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    price: row.price,
    category: row.category,
    status: fromDbStatus(row.status),
    imageUrl: row.image_url,
    createdAt,
    updatedAt: createdAt,
  };
}

export function ProductsTable({ title, description }: ProductsTableProps) {
  const { canEdit } = useAdminAccess();
  const [items, setItems] = useState<Product[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [editing, setEditing] = useState<Product | null>(null);
  const [creating, setCreating] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirmDelete, setConfirmDelete] = useState(false);

  const categoryOptions = useMemo(() => {
    const base = getAdminTypeOptions("product-category", { allLabel: "Tất cả" });
    const known = new Set(base.map((option) => option.value));
    const retired = new Set(["Internet", "Đám mây", "IoT"]);
    const extra = Array.from(
      new Set(
        items
          .map((item) => item.category)
          .filter((value) => value && !known.has(value) && !retired.has(value))
      )
    );
    return [...base, ...extra.map((value) => ({ value, label: value }))];
  }, [items]);

  useEffect(() => {
    let mounted = true;
    fetchProducts().then(({ data, error }) => {
      if (!mounted) return;
      if (error) {
        setLoadError(productErrorMessage(error));
        setItems([]);
        return;
      }
      setLoadError(null);
      setItems(((data ?? []) as ProductRow[]).map(toProduct));
    });
    return () => {
      mounted = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((product) => {
      if (category !== "all" && product.category !== category) return false;
      if (status !== "all" && product.status !== status) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.price.toLowerCase().includes(q)
      );
    });
  }, [items, query, category, status]);

  const sort = useAdminSort("name");
  const sorted = useMemo(
    () =>
      sortRows(filtered, sort.direction, (product) => {
        switch (sort.key) {
          case "category":
            return product.category;
          case "price":
            return priceSortValue(product.price);
          case "status":
            return productStatusLabel[product.status] ?? product.status;
          case "createdAt":
            return product.createdAt;
          case "updatedAt":
            return product.updatedAt;
          default:
            return product.name;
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
    setCategory("all");
    setStatus("all");
  }

  function openEdit(product: Product) {
    setCreating(false);
    setEditing(product);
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
          canEdit ? (
            <Button
              type="button"
              className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
              onClick={() => {
                setEditing(null);
                setCreating(true);
              }}
            >
              Thêm sản phẩm
            </Button>
          ) : undefined
        }
      />

      {loadError ? (
        <p className="rounded-xl bg-white p-4 text-sm text-[#ee0033] ring-1 ring-[#ee0033]/20">
          {loadError}
        </p>
      ) : null}

      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:max-w-3xl">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="product-search">Tìm kiếm</Label>
            <Input
              id="product-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Tên, mô tả, giá…"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="product-category-filter">Danh mục</Label>
            <AdminSelect
              id="product-category-filter"
              value={category}
              onValueChange={setCategory}
              options={categoryOptions}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="product-status-filter">Trạng thái</Label>
            <AdminSelect
              id="product-status-filter"
              value={status}
              onValueChange={setStatus}
              options={statusFilterOptions}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">
            Hiển thị {filtered.length}/{items.length} sản phẩm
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
                <AdminSortHead label="Tên sản phẩm" column="name" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Danh mục" column="category" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Giá" column="price" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Trạng thái" column="status" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Ngày tạo" column="createdAt" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} className="hidden md:table-cell" />
                <AdminSortHead label="Cập nhật" column="updatedAt" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} className="hidden md:table-cell" />
                <TableHead className="whitespace-nowrap text-right">Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={9}
                    className="text-center text-muted-foreground"
                  >
                    Không có sản phẩm phù hợp.
                  </TableCell>
                </TableRow>
              ) : (
                sorted.map((product) => (
                  <TableRow key={product.id}>
                    <AdminRowCheckbox
                      checked={selected.has(product.id)}
                      onCheckedChange={(checked) =>
                        toggleOne(product.id, checked)
                      }
                      aria-label={`Chọn ${product.name}`}
                    />
                    <TableCell>
                      <AdminThumb src={product.imageUrl} alt={product.name} />
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{product.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {product.description}
                      </div>
                    </TableCell>
                    <TableCell>{productCategoryLabel(product.category)}</TableCell>
                    <TableCell>{formatAdminPrice(product.price)}</TableCell>
                    <TableCell>
                      <AdminStatusSelect
                        value={product.status}
                        options={productStatusOptions}
                        activeValue="dang-ban"
                        aria-label={`Trạng thái ${product.name}`}
                        onValueChange={(next) => {
                          const status = next as Product["status"];
                          const previous = product.status;
                          setItems((prev) =>
                            prev.map((row) =>
                              row.id === product.id
                                ? { ...row, status, updatedAt: todayDate() }
                                : row
                            )
                          );
                          updateProduct(product.id, {
                            name: product.name,
                            description: product.description,
                            price: product.price,
                            category: product.category,
                            status: toDbStatus(status),
                            image_url: product.imageUrl,
                          }).then(({ error }) => {
                            if (!error) return;
                            toast({
                              title: "Chưa đổi được trạng thái",
                              description: productErrorMessage(error),
                              tone: "destructive",
                            });
                            setItems((prev) =>
                              prev.map((row) =>
                                row.id === product.id
                                  ? { ...row, status: previous }
                                  : row
                              )
                            );
                          });
                        }}
                      />
                    </TableCell>
                    <TableCell className="hidden whitespace-nowrap text-muted-foreground md:table-cell">
                      {product.createdAt}
                    </TableCell>
                    <TableCell className="hidden whitespace-nowrap text-muted-foreground md:table-cell">
                      {product.updatedAt}
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-right">
                      <div className="inline-flex items-center justify-end gap-1">
                        <AdminRowActions onEdit={() => openEdit(product)} />
                        {canEdit ? (
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            aria-label="Xóa sản phẩm"
                            onClick={() => {
                              setSelected(new Set([product.id]));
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

      <ProductForm
        open={creating || Boolean(editing)}
        onOpenChange={(open) => {
          if (!open) {
            setCreating(false);
            setEditing(null);
          }
        }}
        item={editing}
        onSave={async (next) => {
          const input = {
            name: next.name,
            description: next.description,
            price: next.price,
            category: next.category,
            status: toDbStatus(next.status),
            image_url: next.imageUrl,
          };
          const result = editing
            ? await updateProduct(editing.id, input)
            : await createProduct(input);
          if (result.error || !result.data) {
            return result.error
              ? productErrorMessage(result.error)
              : "Không lưu được sản phẩm.";
          }
          const saved = toProduct(result.data as ProductRow);
          setItems((prev) => {
            const index = prev.findIndex((row) => row.id === saved.id);
            if (index === -1) return [saved, ...prev];
            const copy = [...prev];
            copy[index] = saved;
            return copy;
          });
          return null;
        }}
      />

      <AdminDeleteDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        description={`Bạn có chắc muốn xóa ${selected.size} sản phẩm đã chọn? Sản phẩm sẽ mất và không lấy lại được.`}
        successTitle="Đã xóa sản phẩm"
        successDescription="Sản phẩm đã được gỡ khỏi danh sách."
        onConfirm={async () => {
          const ids = Array.from(selected);
          const results = await Promise.all(ids.map((id) => deleteProduct(id)));
          const failed = results.find((result) => result.error);
          if (failed?.error) {
            toast({
              title: "Chưa xóa được sản phẩm",
              description: productErrorMessage(failed.error),
              tone: "destructive",
            });
            return false;
          }
          setItems((prev) => prev.filter((item) => !ids.includes(item.id)));
          if (editing && ids.includes(editing.id)) setEditing(null);
          setSelected(new Set());
          return true;
        }}
      />
    </div>
  );
}
