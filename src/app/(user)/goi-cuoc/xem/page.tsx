"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PackageDetail } from "@/components/site/package-detail";
import { SimplePageHero } from "@/components/site/simple-page-hero";
import {
  usePackageEdit,
  usePackageEditsReady,
} from "@/components/site/package-edits-provider";
import { getPackageDisplayName } from "@/lib/content";
import { packageFromStoredEdit } from "@/lib/package-edits";

function PackageView() {
  const slug = useSearchParams().get("slug") ?? "";
  const ready = usePackageEditsReady();
  const edit = usePackageEdit(slug);
  const item = edit ? packageFromStoredEdit(edit) : null;

  if (!ready) return null;

  if (!item) {
    return (
      <section className="py-14">
        <p className="mx-auto max-w-6xl px-4 text-sm text-muted-foreground">
          Không tìm thấy gói cước.
        </p>
      </section>
    );
  }

  const categoryLabel =
    item.category === "internet"
      ? "Internet"
      : item.category === "truyen-hinh"
        ? "Truyền hình"
        : "Camera";
  const categoryHref =
    item.category === "internet"
      ? "/internet"
      : item.category === "truyen-hinh"
        ? "/truyen-hinh"
        : "/camera";
  const displayName = getPackageDisplayName(item);

  return (
    <>
      <SimplePageHero
        title={displayName}
        description={item.description}
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label: categoryLabel, href: categoryHref },
          { label: displayName },
        ]}
      />
      <section className="py-14">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <PackageDetail item={item} />
        </div>
      </section>
    </>
  );
}

export default function PackageViewPage() {
  return (
    <Suspense>
      <PackageView />
    </Suspense>
  );
}
