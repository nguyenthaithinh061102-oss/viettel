"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import {
  createProduct,
  deleteProduct,
  fetchProducts,
  productCategoryLabel,
  productErrorMessage,
  updateProduct,
  type ProductInput,
  type ProductRow,
  type ProductStatus,
} from "@/lib/products";
import { formatAdminPrice } from "@/lib/money";
import { importCatalogProducts } from "@/lib/seed-catalog";

const emptyForm: ProductInput = {
  name: "",
  price: "",
  description: "",
  category: "",
  status: "draft",
};

const statusLabel: Record<ProductStatus, string> = {
  draft: "Nháp",
  active: "Đang bán",
  archived: "Lưu trữ",
};

export function ProductsManager() {
  const [rows, setRows] = useState<ProductRow[]>([]);
  const [form, setForm] = useState<ProductInput>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [importing, setImporting] = useState(false);
  const [importNote, setImportNote] = useState<string | null>(null);

  async function loadProducts() {
    const { data, error: fetchError } = await fetchProducts();
    if (fetchError) {
      setError(productErrorMessage(fetchError));
      setRows([]);
      return;
    }
    setError(null);
    setRows((data ?? []) as ProductRow[]);
  }

  useEffect(() => {
    let mounted = true;
    fetchProducts().then(({ data, error: fetchError }) => {
      if (!mounted) return;
      if (fetchError) {
        setError(productErrorMessage(fetchError));
        setRows([]);
      } else {
        setRows((data ?? []) as ProductRow[]);
      }
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  function startEdit(row: ProductRow) {
    setEditingId(row.id);
    setForm({
      name: row.name,
      price: row.price,
      description: row.description,
      category: row.category,
      status: row.status,
    });
    setError(null);
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = form.name.trim();
    const price = form.price.trim();
    if (!name || !price) {
      setError("Nhập tên và giá sản phẩm.");
      return;
    }

    const input: ProductInput = {
      name,
      price,
      description: form.description.trim(),
      category: form.category.trim(),
      status: form.status,
    };

    setSaving(true);
    setError(null);
    const result = editingId
      ? await updateProduct(editingId, input)
      : await createProduct(input);
    setSaving(false);

    if (result.error) {
      setError(productErrorMessage(result.error));
      return;
    }

    cancelEdit();
    setLoading(true);
    await loadProducts();
    setLoading(false);
  }

  async function onDelete(id: string) {
    setSaving(true);
    setError(null);
    const { error: deleteError } = await deleteProduct(id);
    setSaving(false);
    if (deleteError) {
      setError(productErrorMessage(deleteError));
      return;
    }
    if (editingId === id) cancelEdit();
    setRows((current) => current.filter((row) => row.id !== id));
  }

  async function onImportCatalog() {
    setImporting(true);
    setError(null);
    setImportNote(null);
    const { inserted, error: importError } = await importCatalogProducts();
    setImporting(false);

    if (importError) {
      setError(productErrorMessage(importError));
      return;
    }

    setImportNote(
      inserted === 0
        ? "Các gói trên trang đã có trong danh sách."
        : `Đã thêm ${inserted} gói đang bán.`
    );
    setLoading(true);
    await loadProducts();
    setLoading(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4">
        <div>
          <h2 className="text-base font-semibold">Gói cước có sẵn trên web</h2>
          <p className="text-sm text-muted-foreground">
            Đưa 36 gói Internet, Truyền hình và Camera vào danh sách để thử.
            Gói đã có tên trùng sẽ được bỏ qua.
          </p>
          {importNote ? (
            <p className="mt-2 text-sm text-emerald-700">{importNote}</p>
          ) : null}
        </div>
        <Button
          type="button"
          disabled={importing || saving}
          onClick={onImportCatalog}
          className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
        >
          {importing ? "Đang thêm…" : "Thêm vào danh sách"}
        </Button>
      </div>
      <form
        onSubmit={onSubmit}
        className="space-y-4 rounded-xl border p-4"
      >
        <div>
          <h2 className="text-base font-semibold">
            {editingId ? "Sửa sản phẩm" : "Thêm sản phẩm"}
          </h2>
          <p className="text-sm text-muted-foreground">
            Nhập tên, giá và bài viết mô tả sản phẩm.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="product-name">Tên sản phẩm</Label>
            <Input
              id="product-name"
              value={form.name}
              onChange={(event) =>
                setForm((current) => ({ ...current, name: event.target.value }))
              }
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="product-price">Giá</Label>
            <Input
              id="product-price"
              value={form.price}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  price: event.target.value,
                }))
              }
              placeholder="220.000đ/tháng"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="product-category">Danh mục</Label>
            <Input
              id="product-category"
              value={form.category}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  category: event.target.value,
                }))
              }
              placeholder="Internet"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="product-status">Trạng thái</Label>
            <select
              id="product-status"
              value={form.status}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  status: event.target.value as ProductStatus,
                }))
              }
              className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm"
            >
              <option value="draft">Nháp</option>
              <option value="active">Đang bán</option>
              <option value="archived">Lưu trữ</option>
            </select>
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="product-description">Bài viết sản phẩm</Label>
          <Textarea
            id="product-description"
            value={form.description}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                description: event.target.value,
              }))
            }
            placeholder="Nội dung giới thiệu sản phẩm"
            className="min-h-28"
          />
        </div>
        {error ? <p className="text-sm text-destructive">{error}</p> : null}
        <div className="flex flex-wrap gap-2">
          <Button
            type="submit"
            disabled={saving}
            className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
          >
            {saving ? "Đang lưu…" : editingId ? "Lưu thay đổi" : "Thêm sản phẩm"}
          </Button>
          {editingId ? (
            <Button type="button" variant="outline" onClick={cancelEdit}>
              Hủy
            </Button>
          ) : null}
        </div>
      </form>

      {loading ? <Skeleton className="h-40 w-full" /> : null}

      {!loading && !error && rows.length === 0 ? (
        <p className="rounded-xl border p-4 text-sm text-muted-foreground">
          Chưa có sản phẩm.
        </p>
      ) : null}

      {!loading && rows.length > 0 ? (
        <div className="min-w-0 overflow-hidden rounded-xl ring-1 ring-foreground/10">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Sản phẩm</TableHead>
                <TableHead>Giá</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>
                    <div className="font-medium">{row.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {productCategoryLabel(row.category)}
                    </div>
                  </TableCell>
                  <TableCell>{formatAdminPrice(row.price)}</TableCell>
                  <TableCell>
                    <Badge
                      variant={row.status === "active" ? "default" : "secondary"}
                    >
                      {statusLabel[row.status] ?? row.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="space-x-2 whitespace-nowrap text-right">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => startEdit(row)}
                    >
                      Sửa
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      disabled={saving}
                      onClick={() => onDelete(row.id)}
                    >
                      Xóa
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : null}
    </div>
  );
}
