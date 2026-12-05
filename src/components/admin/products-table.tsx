"use client";

import { useMemo, useState } from "react";
import { AdminBulkDeleteButton } from "@/components/admin/admin-bulk-delete-button";
import { AdminDeleteDialog } from "@/components/admin/admin-delete-dialog";
import { AdminListHeader } from "@/components/admin/admin-list-header";
import { AdminRowActions } from "@/components/admin/admin-row-actions";
import { AdminRowCheckbox } from "@/components/admin/admin-row-checkbox";
import { AdminSelect } from "@/components/admin/admin-select";
import { AdminStatusSelect } from "@/components/admin/admin-status-select";
import { AdminThumb } from "@/components/admin/admin-thumb";
import { ProductForm } from "@/components/admin/product-form";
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
import { getAdminTypeOptions, products as initialProducts } from "@/lib/data";
import type { Product } from "@/types";

const categoryOptions = getAdminTypeOptions("product-category", {
  allLabel: "Tất cả",
});
const statusFilterOptions = getAdminTypeOptions("product-status", {
  allLabel: "Tất cả",
});
const productStatusOptions = getAdminTypeOptions("product-status");

type ProductsTableProps = {
  title: string;
  description: string;
};

export function ProductsTable({ title, description }: ProductsTableProps) {
  const [items, setItems] = useState(initialProducts);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [editing, setEditing] = useState<Product | null>(null);
  const [creating, setCreating] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirmDelete, setConfirmDelete] = useState(false);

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
        }
      />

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
                <TableHead className="w-14">Ảnh</TableHead>
                <TableHead>Tên sản phẩm</TableHead>
                <TableHead>Danh mục</TableHead>
                <TableHead>Giá</TableHead>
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
                    colSpan={9}
                    className="text-center text-muted-foreground"
                  >
                    Không có sản phẩm phù hợp.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      <AdminRowCheckbox
                        checked={selected.has(product.id)}
                        onCheckedChange={(checked) =>
                          toggleOne(product.id, checked)
                        }
                        aria-label={`Chọn ${product.name}`}
                      />
                    </TableCell>
                    <TableCell>
                      <AdminThumb src={product.imageUrl} alt={product.name} />
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{product.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {product.description}
                      </div>
                    </TableCell>
                    <TableCell>{product.category}</TableCell>
                    <TableCell>{product.price}</TableCell>
                    <TableCell>
                      <AdminStatusSelect
                        value={product.status}
                        options={productStatusOptions}
                        activeValue="dang-ban"
                        aria-label={`Trạng thái ${product.name}`}
                        onValueChange={(next) => {
                          setItems((prev) =>
                            prev.map((row) =>
                              row.id === product.id
                                ? {
                                    ...row,
                                    status: next as Product["status"],
                                    updatedAt: todayDate(),
                                  }
                                : row
                            )
                          );
                        }}
                      />
                    </TableCell>
                    <TableCell className="hidden whitespace-nowrap text-muted-foreground md:table-cell">
                      {product.createdAt}
                    </TableCell>
                    <TableCell className="hidden whitespace-nowrap text-muted-foreground md:table-cell">
                      {product.updatedAt}
                    </TableCell>
                    <TableCell className="text-right">
                      <AdminRowActions onEdit={() => openEdit(product)} />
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
        description={`Bạn có chắc muốn xóa ${selected.size} sản phẩm đã chọn? Không thể hoàn tác trên danh sách hiện tại.`}
        onConfirm={() => {
          setItems((prev) => prev.filter((item) => !selected.has(item.id)));
          if (editing && selected.has(editing.id)) setEditing(null);
          setSelected(new Set());
        }}
      />
    </div>
  );
}
