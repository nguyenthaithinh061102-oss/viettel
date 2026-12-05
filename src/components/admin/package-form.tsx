"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { ArrowLeft } from "lucide-react";
import { AdminImageField } from "@/components/admin/admin-image-field";
import { AdminPreviewButton } from "@/components/admin/admin-preview-button";
import { showSavePreview } from "@/components/admin/admin-save-preview";
import { AdminSelect } from "@/components/admin/admin-select";
import { toastSaved } from "@/components/admin/admin-toast";
import { useAdminFormState } from "@/components/admin/use-admin-form-state";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getPackageDisplayName } from "@/lib/content";
import type { ServicePackage } from "@/lib/content/types";
import { getAdminTypeOptions } from "@/lib/data";

const categoryOptions = getAdminTypeOptions("package-category");

type PackageFormProps = {
  item?: ServicePackage | null;
};

export function PackageForm({ item }: PackageFormProps) {
  const router = useRouter();
  const isEdit = Boolean(item);
  const initial = useMemo(
    () => ({
      name: item?.name ?? "",
      displayName: item ? getPackageDisplayName(item) : "",
      category: item?.category ?? "internet",
      price: item?.price ?? "",
      priceNote: item?.priceNote ?? "",
      headline: item?.headline ?? "",
      installFee: item?.installFee ?? "",
      promo: item?.promo ?? "",
      description: item?.description ?? "",
      imageUrl: item?.imageUrl ?? "/seed/wifi6-modem.jpg",
    }),
    [item]
  );
  const { values, setField, dirty, saved } = useAdminFormState(
    initial,
    item?.slug ?? "new-package"
  );

  function openPreview() {
    const displayName =
      values.displayName.trim() || values.name.trim() || "Gói cước";
    const categoryLabel =
      categoryOptions.find((option) => option.value === values.category)
        ?.label ?? values.category;

    showSavePreview({
      headline: isEdit ? "Xem trước gói cước" : "Xem trước gói cước mới",
      caption: displayName,
      imageUrl: values.imageUrl.trim(),
      slot: "card",
      href: "/internet",
      hrefLabel: "Mở trang Internet",
      package: {
        displayName,
        code: values.name.trim(),
        categoryLabel,
        price: values.price.trim(),
        headline: values.headline.trim(),
        installFee: values.installFee.trim(),
        promo: values.promo.trim(),
        description: values.description.trim(),
        imageUrl: values.imageUrl.trim() || undefined,
      },
      confirmLabel: dirty
        ? isEdit
          ? "Lưu thay đổi"
          : "Thêm gói"
        : undefined,
      onConfirm: dirty
        ? () => {
            toastSaved(isEdit, "gói cước");
            router.push("/admin/packages");
          }
        : undefined,
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    openPreview();
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          nativeButton={false}
          render={<Link href="/admin/packages" />}
        >
          <ArrowLeft className="size-4" />
          Quay lại
        </Button>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            {isEdit ? "Sửa gói cước" : "Thêm gói cước"}
          </h1>
          <p className="text-sm text-muted-foreground">
            Xem trước thẻ gói trên website, rồi mới lưu.
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Thông tin gói cước</CardTitle>
          <CardDescription>
            Cập nhật tên, giá và ưu đãi hiển thị trên website.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <AdminImageField
              id="pkg-image"
              label="Ảnh gói cước"
              slot="card"
              value={values.imageUrl}
              onChange={(value) => setField("imageUrl", value)}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="pkg-name">Tên gói</Label>
                <Input
                  id="pkg-name"
                  name="name"
                  value={values.name}
                  onChange={(event) => setField("name", event.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pkg-display">Tên hiển thị</Label>
                <Input
                  id="pkg-display"
                  name="displayName"
                  value={values.displayName}
                  onChange={(event) =>
                    setField("displayName", event.target.value)
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pkg-category">Danh mục</Label>
                <AdminSelect
                  id="pkg-category"
                  value={values.category}
                  onValueChange={(value) => setField("category", value)}
                  options={categoryOptions}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pkg-price">Giá</Label>
                <Input
                  id="pkg-price"
                  name="price"
                  value={values.price}
                  onChange={(event) => setField("price", event.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pkg-price-note">Ghi chú giá</Label>
                <Input
                  id="pkg-price-note"
                  name="priceNote"
                  value={values.priceNote}
                  onChange={(event) => setField("priceNote", event.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pkg-headline">Tốc độ / headline</Label>
                <Input
                  id="pkg-headline"
                  name="headline"
                  value={values.headline}
                  onChange={(event) => setField("headline", event.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pkg-install">Phí / ưu đãi lắp đặt</Label>
                <Input
                  id="pkg-install"
                  name="installFee"
                  value={values.installFee}
                  onChange={(event) => setField("installFee", event.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pkg-promo">Ưu đãi kèm gói</Label>
                <Input
                  id="pkg-promo"
                  name="promo"
                  value={values.promo}
                  onChange={(event) => setField("promo", event.target.value)}
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="pkg-description">Mô tả</Label>
                <Textarea
                  id="pkg-description"
                  name="description"
                  value={values.description}
                  onChange={(event) =>
                    setField("description", event.target.value)
                  }
                  rows={5}
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <AdminPreviewButton
                dirty={dirty}
                saved={saved}
                allowWhenClean
                onClick={openPreview}
              />
              <Button
                type="button"
                variant="outline"
                nativeButton={false}
                render={<Link href="/admin/packages" />}
              >
                Hủy
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
