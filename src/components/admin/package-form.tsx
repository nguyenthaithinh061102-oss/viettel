"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useAdminAccess } from "@/components/admin/admin-access";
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
import { getInternetSeriesTitles, getPackageDisplayName } from "@/lib/content";
import {
  isUploadedPackageImage,
  packageSignatureUrl,
} from "@/lib/content/promo-images";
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
const seriesTitles = getInternetSeriesTitles();

type PackageFormProps = {
  item?: ServicePackage | null;
};

export function PackageForm({ item }: PackageFormProps) {
  const { canEdit } = useAdminAccess();
  const router = useRouter();
  const isEdit = Boolean(item);
  const [source, setSource] = useState(item ?? null);
  const [isCustom, setIsCustom] = useState(!item || item.slug.startsWith("moi-"));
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
      equipment: source?.internetPricing?.equipment ?? "",
      series: source?.internetPricing?.series?.trim() || seriesTitles[0],
      description: source?.description ?? "",
      imageUrl: isUploadedPackageImage(source?.imageUrl)
        ? source!.imageUrl!.trim()
        : "",
    }),
    [source]
  );
  const { values, setField, dirty, saved, setSaved } = useAdminFormState(
    initial,
    `${source?.slug ?? "new-package"}-${ready}`
  );
  const defaultImage = useMemo(
    () =>
      packageSignatureUrl({
        slug: source?.slug ?? "",
        category: (values.category as PackageCategory) || "internet",
        name: values.name || source?.name || "",
        headline: values.headline || source?.headline || "",
        features: source?.features,
        internetPricing: {
          ...source?.internetPricing,
          equipment: source?.internetPricing?.equipment ?? "",
          standalone: source?.internetPricing?.standalone ?? "",
          series:
            values.category === "internet"
              ? values.series
              : (source?.internetPricing?.series ?? ""),
        },
      }),
    [source, values.category, values.name, values.headline, values.series]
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
      setIsCustom(Boolean(edit?.details?.custom) || item.slug.startsWith("moi-"));
      setSource(applyPackageEdit(item, edit));
      setReady(true);
    });

    return () => {
      mounted = false;
    };
  }, [item]);

  function draftPackage(slug: string): ServicePackage {
    const category = values.category as PackageCategory;
    return {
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
      installFee: source?.installFee ?? "",
      promo: source?.promo ?? "",
      description: values.description.trim(),
      features: source?.features?.length
        ? source.features
        : [values.headline.trim(), values.equipment.trim()].filter(Boolean),
      conditions: source?.conditions ?? [],
      imageUrl: isUploadedPackageImage(values.imageUrl)
        ? values.imageUrl.trim()
        : undefined,
      internetPricing: {
        equipment: values.equipment.trim(),
        standalone:
          source?.internetPricing?.standalone ||
          (category === "truyen-hinh" ? "" : values.price.trim()),
        areaZone: source?.internetPricing?.areaZone?.trim() || undefined,
        comboEntertainment: source?.internetPricing?.comboEntertainment,
        comboPremium: source?.internetPricing?.comboPremium,
        ipType: source?.internetPricing?.ipType,
        internationalBandwidth: source?.internetPricing?.internationalBandwidth,
        domesticBandwidth: source?.internetPricing?.domesticBandwidth,
        deviceCount: source?.internetPricing?.deviceCount,
        series:
          category === "internet"
            ? values.series
            : source?.internetPricing?.series,
      },
    };
  }

  async function persist() {
    if (!dirty || pending) return;

    setPending(true);
    setError(null);

    const next = draftPackage(source?.slug ?? `moi-${Date.now().toString(36)}`);

    const edit = toPackageEdit(next);
    if (!source || isCustom) {
      edit.details = {
        ...edit.details,
        custom: true,
        category: next.category === "truyen-hinh" ? "tv" : next.category,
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

    const model = draftPackage(source?.slug ?? "xem-truoc");

    showSavePreview({
      headline: isEdit ? "Xem trước gói cước" : "Xem trước gói cước mới",
      caption: displayName,
      imageUrl: model.imageUrl,
      slot: "card",
      href:
        values.category === "truyen-hinh"
          ? "/truyen-hinh"
          : values.category === "camera"
            ? "/camera"
            : "/internet",
      hrefLabel: "Mở trang gói",
      package: {
        displayName,
        code: values.name.trim(),
        categoryLabel,
        price: values.price.trim(),
        headline: values.headline.trim(),
        installFee: values.equipment.trim()
          ? `Thiết bị: ${values.equipment.trim()}`
          : "",
        promo: values.priceNote.trim(),
        description: values.description.trim(),
        imageUrl: model.imageUrl,
        model,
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
            Chỉ nhập mã, tên, giá, tốc độ và thiết bị. Phí hòa mạng, đóng trước
            và quà tặng nhập ở mục Ưu đãi.
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Thông tin gói cước</CardTitle>
          <CardDescription>
            Internet và truyền hình vào đây. Camera chỉ thêm khi là gói có giá
            theo tháng. Chưa có giá thì ghi Liên hệ tư vấn, không ghi 0 đồng.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error ? (
              <p className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
                {error}
              </p>
            ) : null}
            <fieldset disabled={!canEdit} className="min-w-0 space-y-4 border-0 p-0">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="pkg-category">Danh mục</Label>
                <AdminSelect
                  id="pkg-category"
                  value={values.category}
                  onValueChange={(value) => {
                    setField("category", value);
                    if (value === "internet" && !seriesTitles.includes(values.series)) {
                      setField("series", seriesTitles[0]);
                    }
                  }}
                  options={categoryOptions}
                />
              </div>
              {values.category === "internet" ? (
                <div className="space-y-2">
                  <Label htmlFor="pkg-series">Nhóm trên trang Internet</Label>
                  <AdminSelect
                    id="pkg-series"
                    value={values.series || seriesTitles[0]}
                    onValueChange={(value) => setField("series", value)}
                    options={(source?.internetPricing?.series &&
                    !seriesTitles.includes(source.internetPricing.series)
                      ? [source.internetPricing.series, ...seriesTitles]
                      : seriesTitles
                    ).map((title) => ({ value: title, label: title }))}
                  />
                </div>
              ) : null}
              <div className="space-y-2">
                <Label htmlFor="pkg-name">Mã gói</Label>
                <Input
                  id="pkg-name"
                  name="name"
                  value={values.name}
                  onChange={(event) => setField("name", event.target.value)}
                  placeholder="NetVT1"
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
                  placeholder="Internet 300 Mbps"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pkg-price">Giá / tháng</Label>
                <Input
                  id="pkg-price"
                  name="price"
                  value={values.price}
                  onChange={(event) => setField("price", event.target.value)}
                  placeholder="265.000đ/tháng"
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Ghi kèm cách tính nếu cần, ví dụ 265.000đ/tháng, 265.000
                  đồng/tháng hoặc 265.000 VND/tháng.
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="pkg-price-note">Khu vực</Label>
                <Input
                  id="pkg-price-note"
                  name="priceNote"
                  value={values.priceNote}
                  onChange={(event) => setField("priceNote", event.target.value)}
                  placeholder="Ngoại thành 195.000đ · Nội thành 235.000đ"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pkg-headline">Tốc độ hoặc hình thức</Label>
                <Input
                  id="pkg-headline"
                  name="headline"
                  value={values.headline}
                  onChange={(event) => setField("headline", event.target.value)}
                  placeholder="300 Mbps hoặc App TV360"
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="pkg-equipment">Thiết bị đi kèm</Label>
                <Input
                  id="pkg-equipment"
                  name="equipment"
                  value={values.equipment}
                  onChange={(event) => setField("equipment", event.target.value)}
                  placeholder="1 modem WiFi 6"
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="pkg-description">Mô tả ngắn</Label>
                <Textarea
                  id="pkg-description"
                  name="description"
                  value={values.description}
                  onChange={(event) =>
                    setField("description", event.target.value)
                  }
                  rows={3}
                  placeholder="Một câu về đối tượng dùng gói. Không dán cả bảng giá."
                />
              </div>
            </div>
            <AdminImageField
              id="pkg-image"
              label="Ảnh (không bắt buộc)"
              slot="card"
              value={values.imageUrl}
              fallbackSrc={defaultImage}
              onChange={(value) => setField("imageUrl", value)}
            />

            </fieldset>
            <div className="flex flex-wrap gap-2 pt-2">
              {canEdit ? (
                <AdminPreviewButton
                  dirty={dirty && !pending && ready}
                  saved={saved}
                  allowWhenClean={ready && !pending}
                  onClick={openPreview}
                />
              ) : null}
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
