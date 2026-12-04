"use client";

import { useEffect } from "react";
import { HomePackageTabs } from "@/components/landing/home-package-tabs";
import {
  useInstallPromos,
  usePackageEditsReady,
  useStoredPackages,
} from "@/components/site/package-edits-provider";
import { InstallPromoGrid } from "@/components/site/install-promo-grid";
import { PackageGrid } from "@/components/site/package-grid";
import type { InstallPromoLine, PackageCategory } from "@/lib/content";

export function StoredPackageList({
  category,
  title,
}: {
  category: PackageCategory;
  title: string;
}) {
  const ready = usePackageEditsReady();
  const items = useStoredPackages(category);
  if (!ready || items.length === 0) return null;

  return (
    <section className="border-b py-14">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h2 className="mb-6 text-2xl font-semibold tracking-tight">{title}</h2>
        <PackageGrid items={items} />
      </div>
    </section>
  );
}

const promoBlocks: { line: InstallPromoLine; title: string }[] = [
  { line: "wifi6", title: "Ưu đãi lắp đặt Wi-Fi 6" },
  { line: "wifi7", title: "Ưu đãi lắp đặt Wi-Fi 7" },
  { line: "business", title: "Ghi chú bảng báo giá doanh nghiệp" },
  { line: "camera", title: "Ưu đãi combo Internet + camera" },
  { line: "smoke", title: "Ưu đãi cảm biến khói" },
  { line: "tv", title: "Ưu đãi truyền hình" },
];

export function StoredPromoBlocks({
  lines = ["wifi6", "wifi7", "business", "camera", "smoke"],
}: {
  lines?: InstallPromoLine[];
}) {
  const ready = usePackageEditsReady();
  const wifi6 = useInstallPromos("wifi6");
  const wifi7 = useInstallPromos("wifi7");
  const business = useInstallPromos("business");
  const camera = useInstallPromos("camera");
  const smoke = useInstallPromos("smoke");
  const tv = useInstallPromos("tv");
  const byLine = { wifi6, wifi7, business, camera, smoke, tv };
  const visible = promoBlocks.filter(
    (block) => lines.includes(block.line) && (byLine[block.line]?.length ?? 0) > 0
  );
  useEffect(() => {
    if (!ready) return;
    const id = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    if (!id) return;
    document.getElementById(id)?.scrollIntoView({ block: "start" });
  }, [ready, wifi6, wifi7, business, camera, smoke, tv]);
  if (!ready || visible.length === 0) return null;

  return (
    <section id="uu-dai" className="scroll-mt-24 border-b py-14">
      <div className="mx-auto w-full max-w-6xl space-y-8 px-4 sm:px-6">
        {visible.map((block) => {
          const items = byLine[block.line] ?? [];
          return (
            <div
              key={block.line}
              id={block.line === "business" ? "uu-dai-doanh-nghiep" : `uu-dai-${block.line}`}
              className="scroll-mt-24"
            >
              <p className="mb-3 text-sm font-medium text-muted-foreground">{block.title}</p>
              <InstallPromoGrid line={block.line} items={items} />
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function StoredHomePackages() {
  const ready = usePackageEditsReady();
  const internet = useStoredPackages("internet");
  const tv = useStoredPackages("truyen-hinh");
  const camera = useStoredPackages("camera");
  if (!ready) return null;

  const tabs = [
    { value: "internet", label: "Internet", href: "/internet", items: internet },
    { value: "tv", label: "Truyền hình", href: "/truyen-hinh", items: tv },
    { value: "camera", label: "Camera", href: "/camera", items: camera },
  ].filter((tab) => tab.items.length > 0);

  if (tabs.length === 0) return null;
  return <HomePackageTabs tabs={tabs} />;
}
