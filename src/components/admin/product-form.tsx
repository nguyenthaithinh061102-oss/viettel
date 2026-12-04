"use client";

import { useMemo } from "react";
import { useAdminAccess } from "@/components/admin/admin-access";
import { AdminImageField } from "@/components/admin/admin-image-field";
import { AdminPreviewButton } from "@/components/admin/admin-preview-button";
import { showSavePreview } from "@/components/admin/admin-save-preview";
import { AdminSelect } from "@/components/admin/admin-select";
import { toast, toastSaved } from "@/components/admin/admin-toast";
import { useAdminFormState } from "@/components/admin/use-admin-form-state";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { todayDate } from "@/lib/admin-timestamps";
import { getAdminTypeOptions } from "@/lib/data";
import type { Product } from "@/types";

const categoryOptions = getAdminTypeOptions("product-category");
const statusOptions = getAdminTypeOptions("product-status");

type ProductFormProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item?: Product | null;
  onSave: (item: Product) => Promise<string | null>;
};

export function ProductForm({
  open,
  onOpenChange,
  item,
  onSave,
}: ProductFormProps) {
  const { canEdit } = useAdminAccess();
  const isEdit = Boolean(item);
  const initial = useMemo(
    () => ({
      name: item?.name ?? "",
      description: item?.description ?? "",
      price: item?.price ?? "",
      category: item?.category ?? "Camera",
      status: item?.status ?? "dang-ban",
      imageUrl: item?.imageUrl ?? "",
    }),
    [item]
  );
  const { values, setField, dirty, saved } = useAdminFormState(
    initial,
    `${open}-${item?.id ?? "new-product"}`
  );

  function openPreview() {
    const statusLabel =
      statusOptions.find((option) => option.value === values.status)?.label ??
      values.status;

    showSavePreview({
      headline: isEdit ? "Xem trước sản phẩm" : "Xem trước sản phẩm mới",
      caption: values.name.trim() || "Sản phẩm",
      imageUrl: values.imageUrl.trim(),
      slot: "card",
      href: "/",
      hrefLabel: "Xem trang chủ",
      product: {
        name: values.name.trim(),
        description: values.description.trim(),
        price: values.price.trim(),
        category: values.category,
        statusLabel,
        imageUrl: values.imageUrl.trim() || undefined,
      },
      confirmLabel: dirty
        ? isEdit
          ? "Lưu thay đổi"
          : "Thêm sản phẩm"
        : undefined,
      onConfirm: dirty
        ? () => {
            const now = todayDate();
            void onSave({
              id: item?.id ?? "",
              name: values.name.trim(),
              description: values.description.trim(),
              price: values.price.trim(),
              category: values.category,
              status: values.status as Product["status"],
              imageUrl: values.imageUrl.trim(),
              createdAt: item?.createdAt ?? now,
              updatedAt: now,
            }).then((error) => {
              if (error) {
                toast({
                  title: "Chưa lưu được sản phẩm",
                  description: error,
                  tone: "destructive",
                });
                return;
              }
              toastSaved(isEdit, "sản phẩm");
              onOpenChange(false);
            });
          }
        : undefined,
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    openPreview();
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {isEdit ? "Sửa sản phẩm" : "Thêm sản phẩm"}
          </DialogTitle>
          <DialogDescription>
            Chỉ thêm thiết bị đã có giá bán, ví dụ camera khi có mã và giá.
            Gói Internet, truyền hình và combo thêm ở mục Gói cước.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <fieldset disabled={!canEdit} className="min-w-0 space-y-4 border-0 p-0">
          <AdminImageField
            id="product-image"
            label="Ảnh sản phẩm"
            slot="card"
            value={values.imageUrl}
            onChange={(value) => setField("imageUrl", value)}
          />
          <div className="space-y-2">
            <Label htmlFor="product-name">Tên sản phẩm</Label>
            <Input
              id="product-name"
              name="name"
              value={values.name}
              onChange={(event) => setField("name", event.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="product-description">Mô tả</Label>
            <Textarea
              id="product-description"
              name="description"
              value={values.description}
              onChange={(event) => setField("description", event.target.value)}
              rows={3}
              required
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="product-price">Giá</Label>
              <Input
                id="product-price"
                name="price"
                value={values.price}
                onChange={(event) => setField("price", event.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="product-category">Danh mục</Label>
              <AdminSelect
                id="product-category"
                value={values.category}
                onValueChange={(value) => setField("category", value)}
                options={categoryOptions}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="product-status">Trạng thái</Label>
            <AdminSelect
              id="product-status"
              value={values.status}
              onValueChange={(value) => setField("status", value)}
              options={statusOptions}
            />
          </div>

          </fieldset>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Quay lại
            </Button>
            {canEdit ? (
              <AdminPreviewButton
                dirty={dirty}
                saved={saved}
                allowWhenClean
                onClick={openPreview}
              />
            ) : null}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
