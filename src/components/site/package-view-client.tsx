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
import {
  categoryBasePath,
  categoryLabel,
} from "@/lib/content/package-paths";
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

  const label = categoryLabel(item.category);
  const categoryHref = categoryBasePath(item.category);
  const displayName = getPackageDisplayName(item);

  return (
    <>
      <SimplePageHero
        title={displayName}
        description={item.description}
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label, href: categoryHref },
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

export function PackageViewClientPage() {
  return (
    <Suspense>
      <PackageView />
    </Suspense>
  );
}
