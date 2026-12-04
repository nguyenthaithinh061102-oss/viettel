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
import type { AdminPromo } from "@/types";

const groupOptions = getAdminTypeOptions("promo-group");

type PromoFormProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item?: AdminPromo | null;
  onSave: (item: AdminPromo) => Promise<string | null>;
};

export function PromoForm({ open, onOpenChange, item, onSave }: PromoFormProps) {
  const { canEdit } = useAdminAccess();
  const isEdit = Boolean(item);
  const initial = useMemo(
    () => ({
      title: item?.title ?? "",
      group: item?.group ?? "wifi-6",
      description: item?.description ?? "",
      imageUrl: item?.imageUrl ?? "",
    }),
    [item]
  );
  const { values, setField, dirty, saved } = useAdminFormState(
    initial,
    `${open}-${item?.id ?? "new-promo"}`
  );

  function openPreview() {
    const groupLabel =
      groupOptions.find((option) => option.value === values.group)?.label ??
      values.group;

    showSavePreview({
      headline: isEdit ? "Xem trước ưu đãi" : "Xem trước ưu đãi mới",
      caption: values.title.trim() || "Ưu đãi",
      imageUrl: values.imageUrl.trim(),
      slot: "card",
      href: "/",
      hrefLabel: "Xem trang chủ",
      promo: {
        title: values.title.trim(),
        description: values.description.trim(),
        groupLabel,
        imageUrl: values.imageUrl.trim() || undefined,
      },
      confirmLabel: dirty
        ? isEdit
          ? "Lưu thay đổi"
          : "Thêm ưu đãi"
        : undefined,
      onConfirm: dirty
        ? () => {
            const now = todayDate();
            void onSave({
              id: item?.id ?? `promo-${Date.now()}`,
              title: values.title.trim(),
              description: values.description.trim(),
              group: values.group as AdminPromo["group"],
              imageUrl: values.imageUrl.trim(),
              createdAt: item?.createdAt ?? now,
              updatedAt: now,
            }).then((error) => {
              if (error) {
                toast({
                  title: "Chưa lưu được ưu đãi",
                  description: error,
                  tone: "destructive",
                });
                return;
              }
              toastSaved(isEdit, "ưu đãi");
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
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Sửa ưu đãi" : "Thêm ưu đãi"}</DialogTitle>
          <DialogDescription>
            Một ưu đãi là một điều kiện ngắn: đóng trước, phí hòa mạng hoặc quà
            tặng. Không nhập tốc độ, giá tháng hay thông số kỹ thuật của gói.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <fieldset disabled={!canEdit} className="min-w-0 space-y-4 border-0 p-0">
          <div className="space-y-2">
            <Label htmlFor="promo-title">Tên ưu đãi</Label>
            <Input
              id="promo-title"
              name="title"
              value={values.title}
              onChange={(event) => setField("title", event.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="promo-group">Áp dụng cho</Label>
            <AdminSelect
              id="promo-group"
              value={values.group}
              onValueChange={(value) => setField("group", value)}
              options={groupOptions}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="promo-description">Điều kiện ngắn</Label>
            <Textarea
              id="promo-description"
              name="description"
              value={values.description}
              onChange={(event) => setField("description", event.target.value)}
              rows={3}
              placeholder="Ví dụ: Đóng 12 tháng tặng 1 tháng. Phí hòa mạng 300.000đ."
              required
            />
          </div>
          <AdminImageField
            id="promo-image"
            label="Ảnh (không bắt buộc)"
            slot="card"
            value={values.imageUrl}
            onChange={(value) => setField("imageUrl", value)}
          />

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
