"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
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
import type { PackageCategory, ServicePackage } from "@/lib/content/types";
import { getAdminTypeOptions } from "@/lib/data";
import {
  applyPackageEdit,
  fetchPackageEdits,
  packageEditErrorMessage,
  savePackageEdit,
  toPackageEdit,
  type PackageEdit,
} from "@/lib/package-edits";

const categoryOptions = getAdminTypeOptions("package-category");

type PackageFormProps = {
  item?: ServicePackage | null;
};

export function PackageForm({ item }: PackageFormProps) {
  const router = useRouter();
  const isEdit = Boolean(item);
  const [source, setSource] = useState(item ?? null);
  const [ready, setReady] = useState(!item);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const initial = useMemo(
    () => ({
      name: source?.name ?? "",
      displayName: source ? getPackageDisplayName(source) : "",
      category: source?.category ?? "internet",
      price: source?.price ?? "",
      priceNote: source?.priceNote ?? "",
      headline: source?.headline ?? "",
      installFee: source?.installFee ?? "",
      promo: source?.promo ?? "",
      description: source?.description ?? "",
      imageUrl: source?.imageUrl ?? "/hero-mascot.png",
    }),
    [source]
  );
  const { values, setField, dirty, saved, setSaved } = useAdminFormState(
    initial,
    `${source?.slug ?? "new-package"}-${ready}`
  );

  useEffect(() => {
    if (!item) return;
    let mounted = true;

    fetchPackageEdits().then(({ data, error: fetchError }) => {
      if (!mounted) return;
      if (fetchError) {
        setError(packageEditErrorMessage(fetchError));
        setReady(true);
        return;
      }
      const edit = ((data ?? []) as PackageEdit[]).find(
        (row) => row.slug === item.slug
      );
      setSource(applyPackageEdit(item, edit));
      setReady(true);
    });

    return () => {
      mounted = false;
    };
  }, [item]);

  async function persist() {
    if (!dirty || pending) return;

    setPending(true);
    setError(null);

    const category = values.category as PackageCategory;
    const slug = source?.slug ?? `moi-${Date.now().toString(36)}`;
    const next: ServicePackage = {
      ...(source ?? {
        slug,
        features: [],
        conditions: [],
        highlight: false,
      }),
      slug,
      category,
      name: values.name.trim(),
      displayName: values.displayName.trim() || values.name.trim(),
      price: values.price.trim(),
      priceNote: values.priceNote.trim(),
      headline: values.headline.trim(),
      installFee: values.installFee.trim(),
      promo: values.promo.trim(),
      description: values.description.trim(),
      imageUrl: values.imageUrl.trim() || undefined,
    };

    const edit = toPackageEdit(next);
    if (!source) {
      edit.details = {
        ...edit.details,
        custom: true,
        category: category === "truyen-hinh" ? "tv" : category,
      };
    }

    const { error: saveError } = await savePackageEdit(edit);
    setPending(false);

    if (saveError) {
      setError(packageEditErrorMessage(saveError));
      return;
    }

    setSaved(true);
    toastSaved(isEdit, "gói cước");
    router.push("/admin/packages");
  }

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
      confirmLabel: dirty ? (pending ? "Đang lưu..." : isEdit ? "Lưu thay đổi" : "Thêm gói") : undefined,
      onConfirm: dirty ? () => void persist() : undefined,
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
            Xem trước thẻ gói, rồi lưu vào database để hiện trên website.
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
            {error ? (
              <p className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
                {error}
              </p>
            ) : null}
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
                dirty={dirty && !pending && ready}
                saved={saved}
                allowWhenClean={ready && !pending}
                onClick={openPreview}
              />
              <Button
                type="button"
                variant="outline"
                nativeButton={false}
                render={<Link href="/admin/packages" />}
              >
                Quay lại
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
