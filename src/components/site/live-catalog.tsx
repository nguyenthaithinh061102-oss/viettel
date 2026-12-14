"use client";

import { InstallPromoGrid } from "@/components/site/install-promo-grid";
import {
  useDbPackages,
  useInstallPromos,
  usePackageEditsReady,
} from "@/components/site/package-edits-provider";
import { PackageGrid } from "@/components/site/package-grid";
import dynamic from "next/dynamic";
import { PackageSeriesBanner } from "@/components/site/package-series-banner";
import { PageHero } from "@/components/site/page-hero";
import {
  getInstallPromosByLine,
  getInternetPackageGroups,
  groupInternetPackages,
  packages,
  type InstallPromoLine,
  type PackageCategory,
  type ServicePackage,
} from "@/lib/content";
import { seedImages } from "@/lib/content/promo-images";
import { cn } from "@/lib/utils";

const WifiCostCalculator = dynamic(
  () =>
    import("@/components/site/wifi-cost-calculator").then((mod) => ({
      default: mod.WifiCostCalculator,
    })),
  {
    loading: () => (
      <div
        id="tinh-chi-phi"
        className="mx-auto min-h-[28rem] w-full max-w-[1264px]"
        aria-hidden
      />
    ),
    ssr: false,
  }
);

export function LivePackageGrid({
  category,
  fallback,
}: {
  category: PackageCategory;
  fallback: ServicePackage[];
}) {
  const ready = usePackageEditsReady();
  const live = useDbPackages(category);
  const items = ready && live && live.length > 0 ? live : fallback;
  return <PackageGrid items={items} />;
}

const jumpLabels: Record<string, string> = {
  "wifi6-xa": "Wi‑Fi 6",
  "wifi7-1g": "Wi‑Fi 7 · 1G",
  "wifi7-2g": "Wi‑Fi 7 · 2G",
  "dn-nho": "DN nhỏ",
  "dn-lon": "DN lớn",
};

function promoHeading(line: InstallPromoLine) {
  if (line === "wifi7") return "Điều kiện lắp Wi‑Fi 7";
  if (line === "business") return "Ghi chú doanh nghiệp";
  return "Ưu đãi / điều kiện Wi‑Fi 6";
}

function withCatalogSeries(item: ServicePackage): ServicePackage {
  if (item.internetPricing?.series?.trim()) return item;
  const series = packages.find((pkg) => pkg.slug === item.slug)?.internetPricing
    ?.series;
  if (!series || !item.internetPricing) return item;
  return {
    ...item,
    internetPricing: { ...item.internetPricing, series },
  };
}

export function InternetCatalog() {
  const ready = usePackageEditsReady();
  const live = useDbPackages("internet");
  const dbItems = (live ?? [])
    .filter((item) => item.category === "internet")
    .map(withCatalogSeries);
  const useDb = ready && dbItems.length > 0;
  const groups = useDb
    ? groupInternetPackages(dbItems)
    : getInternetPackageGroups();
  const grouped = new Set(
    groups.flatMap((group) => group.items.map((item) => item.slug))
  );
  const extras = useDb
    ? dbItems.filter((item) => !grouped.has(item.slug))
    : [];
  const packageOptions = groups.map((group) => ({
    key: group.key,
    label: jumpLabels[group.key] ?? group.title,
    href: `#${group.key}`,
  }));

  return (
    <>
      <PageHero
        titlePrefix="Trải nghiệm"
        title="Internet không giới hạn"
        priceFrom="Từ 195.000đ/tháng"
        benefits={[
          "Băng thông lên tới 1 Gbps, tối thiểu 300 Mbps",
          "Tặng miễn phí Modem Wi‑Fi thế hệ thứ 6",
        ]}
        imageSrc={seedImages.internetHeroFamily}
        imageAlt="Gia đình kết nối Internet Viettel - phủ sóng ổn định cả nhà"
        imageLayout="illustration"
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Internet" },
        ]}
        packageOptions={packageOptions}
        packagePickerLabel="Chọn nhóm gói"
        secondaryCta={{
          label: "Kiểm tra địa chỉ lắp đặt",
          href: "#tinh-chi-phi",
        }}
      />

      <WifiCostCalculator />

      {groups.map((group, index) => (
        <section
          key={group.key}
          id={group.key}
          className={cn(
            "scroll-mt-24 py-10 sm:scroll-mt-20 sm:py-12",
            index % 2 === 0 ? "bg-[#f7f8fa]" : "bg-white"
          )}
        >
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <PackageSeriesBanner
              title={group.title}
              description={group.description}
              promoLine={group.promoLine}
            />
            {group.showPromos ? (
              <GroupPromoNotes line={group.promoLine} />
            ) : null}
            <PackageGrid items={group.items} />
          </div>
        </section>
      ))}

      {extras.length > 0 ? (
        <section className="scroll-mt-24 bg-white py-10 sm:py-12">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <PackageSeriesBanner
              title="Gói khác"
              description="Gói Internet chưa gắn nhóm Wi‑Fi 6, Wi‑Fi 7 hoặc doanh nghiệp."
            />
            <PackageGrid items={extras} />
          </div>
        </section>
      ) : null}
    </>
  );
}

function GroupPromoNotes({ line }: { line: InstallPromoLine }) {
  const ready = usePackageEditsReady();
  const saved = useInstallPromos(line);
  const storedNotes = (saved ?? []).filter(
    (item) => !item.imageUrl?.trim() && !item.content?.trim()
  );
  const notes = storedNotes.length
    ? storedNotes
    : ready
      ? getInstallPromosByLine(line)
      : [];
  if (notes.length === 0) return null;

  return (
    <div className="mb-6 scroll-mt-24 sm:mb-8">
      <p className="mb-2 text-xs font-semibold tracking-wide text-[#0b1220]/45 uppercase">
        {promoHeading(line)}
      </p>
      <InstallPromoGrid line={line} items={notes} />
    </div>
  );
}

export function LivePromoSection({
  line,
  title,
}: {
  line: InstallPromoLine;
  title: string;
}) {
  const ready = usePackageEditsReady();
  const saved = useInstallPromos(line);
  const notes = (saved ?? []).filter(
    (item) => !item.imageUrl?.trim() && !item.content?.trim()
  );
  if (!ready || notes.length === 0) return null;

  return (
    <section className="border-t border-[#ee0033]/10 bg-white py-10 sm:py-12">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h2 className="mb-4 flex items-center gap-3 text-xl font-bold tracking-tight text-[#111] sm:text-2xl">
          <span
            aria-hidden
            className="h-6 w-1 shrink-0 rounded-full bg-[#ee0033]"
          />
          {title}
        </h2>
        <InstallPromoGrid line={line} items={notes} />
      </div>
    </section>
  );
}
