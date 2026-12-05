"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Check } from "lucide-react";
import { SectionShell } from "@/components/landing/section-shell";
import { Button } from "@/components/ui/button";
import {
  getPackageDisplayName,
  getPackagePromoLine,
  type ServicePackage,
} from "@/lib/content";
import { cn } from "@/lib/utils";

export type HomePackageTab = {
  value: string;
  label: string;
  href: string;
  items: ServicePackage[];
};

type HomePackageTabsProps = {
  tabs: HomePackageTab[];
};

function shortSwitcherLabel(item: ServicePackage): string {
  if (item.category === "truyen-hinh") {
    if (item.slug === "tv-basic") return "TV Cơ bản";
    if (item.slug === "tv-family") return "TV Gia đình";
    if (item.slug === "tv-sport") return "TV Thể thao";
    return item.name.replace(/^Truyền hình\s+/i, "TV ");
  }
  if (item.category === "camera") {
    if (item.slug === "camera-1") return "1 mắt";
    if (item.slug === "camera-2") return "2 mắt";
    if (item.slug === "camera-4") return "4 mắt";
    return item.name.replace(/^Camera\s+/i, "");
  }
  const line = getPackagePromoLine(item);
  if (line === "wifi6") return "Wi‑Fi 6 Home";
  if (line === "wifi7") return "Wi‑Fi 7 Pro";
  if (line === "business") return "DN PRO";
  return getPackageDisplayName(item);
}

function splitHeadline(item: ServicePackage): { main: string; unit: string } {
  if (item.category === "truyen-hinh") {
    const match = item.headline.match(/^(\d+\+?)\s*(.*)$/);
    if (match) return { main: match[1], unit: match[2] || "kênh" };
    return { main: item.headline, unit: "kênh" };
  }
  if (item.category === "camera") {
    const cloud = item.features.find((f) => /cloud|lưu/i.test(f));
    const days = cloud?.match(/(\d+)\s*ngày/i);
    if (days) return { main: days[1], unit: "ngày lưu" };
    const eyes = item.headline.match(/^(\d+)/);
    if (eyes) return { main: eyes[1], unit: "mắt camera" };
    return { main: item.headline, unit: "" };
  }
  const speed = item.headline.match(/^([\d.,]+(?:\s*[–-]\s*[\d.,]+)?)\s*(.*)$/i);
  if (speed) return { main: speed[1], unit: speed[2] || "" };
  return { main: item.headline, unit: "" };
}

function taglineFor(item: ServicePackage): string {
  if (item.category === "internet") {
    const line = getPackagePromoLine(item);
    if (line === "wifi6") return "Mượt cho cả nhà";
    if (line === "wifi7") return "Siêu tốc cho nhà nhiều thiết bị";
    return "Ổn định cho văn phòng nhỏ";
  }
  if (item.category === "truyen-hinh") {
    if (item.slug.includes("sport")) return "Trận đấu và sự kiện nóng";
    if (item.slug.includes("family")) return "Phim và thể thao cho gia đình";
    return "Kênh thiết yếu mỗi ngày";
  }
  if (item.slug === "camera-4") return "Bao phủ cả nhà / quán nhỏ";
  if (item.slug === "camera-2") return "Quan sát cổng và sân";
  return "Giám sát vị trí quan trọng";
}

function fitFor(item: ServicePackage): string {
  if (item.category === "internet") {
    const line = getPackagePromoLine(item);
    if (line === "wifi6") return "Phù hợp: Nhà xã/ngoại thành, 4–6 thiết bị";
    if (line === "wifi7") return "Phù hợp: Nhà nhiều tầng, stream & làm việc";
    return "Phù hợp: Công ty nhỏ, IP động";
  }
  if (item.category === "truyen-hinh") {
    if (item.slug.includes("sport")) return "Phù hợp: Người mê thể thao";
    if (item.slug.includes("family")) return "Phù hợp: Cả nhà cùng xem";
    return "Phù hợp: Xem kênh cơ bản";
  }
  if (item.slug === "camera-4") return "Phù hợp: Nhà lớn, quán cafe";
  if (item.slug === "camera-2") return "Phù hợp: Nhà phố, nhà vườn";
  return "Phù hợp: Cửa chính, 1 điểm nóng";
}

export function HomePackageTabs({ tabs }: HomePackageTabsProps) {
  const initialService = tabs[0]?.value ?? "internet";
  const [service, setService] = useState(initialService);

  const activeTab = tabs.find((tab) => tab.value === service) ?? tabs[0];
  const items = activeTab?.items ?? [];

  const defaultSlug = useMemo(() => {
    const highlighted = items.find((item) => item.highlight);
    return highlighted?.slug ?? items[Math.min(1, items.length - 1)]?.slug ?? "";
  }, [items]);

  const [selectedSlug, setSelectedSlug] = useState(defaultSlug);

  const selected =
    items.find((item) => item.slug === selectedSlug) ?? items[0] ?? null;

  // Keep selection valid when switching service tabs
  const activeSlug =
    selected && items.some((item) => item.slug === selected.slug)
      ? selected.slug
      : defaultSlug;
  const activeItem =
    items.find((item) => item.slug === activeSlug) ?? items[0] ?? null;

  if (!activeTab || !activeItem) return null;

  const { main, unit } = splitHeadline(activeItem);
  const title =
    activeItem.category === "truyen-hinh" || activeItem.category === "camera"
      ? shortSwitcherLabel(activeItem).replace(/^(\d+)\s*mắt$/, "Camera $1 mắt")
      : getPackageDisplayName(activeItem);
  const features = activeItem.features.slice(0, 3);
  const popular =
    activeItem.highlight || activeItem.slug === defaultSlug;

  return (
    <SectionShell
      id="goi-cuoc"
      tone="muted"
      band="main"
    >
        <div className="mb-4 sm:mb-6">
          <h2 className="text-xl font-semibold tracking-tight text-[#0b1220] sm:text-3xl">
            Gói nổi bật — giá rõ, đăng ký nhanh
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground sm:mt-2 sm:text-base">
            Xem nhanh 3 gói tiêu biểu theo dịch vụ. Mở bảng giá đầy đủ để so
            sánh thêm.
          </p>
        </div>

        <div className="mb-3 flex gap-1.5 overflow-x-auto pb-1 sm:mb-4 sm:flex-wrap sm:gap-2">
          {tabs.map((tab) => {
            const active = tab.value === activeTab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => {
                  setService(tab.value);
                  const nextHighlight =
                    tab.items.find((item) => item.highlight)?.slug ??
                    tab.items[Math.min(1, tab.items.length - 1)]?.slug ??
                    "";
                  setSelectedSlug(nextHighlight);
                }}
                className={cn(
                  "min-h-10 shrink-0 rounded-full px-3.5 text-sm font-semibold transition sm:min-h-11 sm:px-5",
                  active
                    ? "bg-[#ee0033] text-white shadow-sm"
                    : "bg-white text-[#0b1220] shadow-sm hover:bg-white/90"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#ee0033]/15 bg-white text-[#111] shadow-[0_14px_36px_-22px_rgba(238,0,51,0.35)] sm:rounded-[20px]">
          <div className="bg-gradient-to-br from-[#fff7f8] via-white to-[#ffe9ef] px-5 py-5 sm:px-6 sm:py-6">
            {popular ? (
              <span className="inline-flex rounded-full bg-[#ee0033] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                Được chọn nhiều
              </span>
            ) : (
              <span className="inline-flex rounded-full bg-[#fff0f3] px-2.5 py-0.5 text-[11px] font-medium text-[#ee0033]">
                {activeTab.label}
              </span>
            )}
            <h3 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">
              {title}
            </h3>
            <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="text-3xl font-extrabold tracking-tight text-[#ee0033] sm:text-4xl">
                {main}
              </span>
              {unit ? (
                <span className="text-sm font-medium text-[#666] sm:text-base">
                  {unit}
                </span>
              ) : null}
            </p>
            <p className="mt-2 max-w-2xl text-sm text-[#555]">
              {taglineFor(activeItem)}
              <span className="text-[#ccc]"> · </span>
              <span className="text-[#777]">{fitFor(activeItem)}</span>
            </p>
          </div>

          <div
            className={cn(
              "grid border-t border-[#ee0033]/10",
              features.length >= 3
                ? "grid-cols-1 sm:grid-cols-3"
                : features.length === 2
                  ? "grid-cols-1 sm:grid-cols-2"
                  : "grid-cols-1"
            )}
          >
            {features.map((feature) => (
              <div
                key={feature}
                className="flex min-h-[4.25rem] items-center gap-2.5 border-b border-[#ee0033]/10 px-5 py-3.5 last:border-b-0 sm:border-b-0 sm:border-r sm:px-6 sm:last:border-r-0"
              >
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#fff0f3]">
                  <Check
                    className="size-3.5 text-[#ee0033]"
                    strokeWidth={3}
                  />
                </span>
                <span className="text-sm leading-snug text-[#333]">
                  {feature}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ee0033]/10 bg-[#fff7f8] px-5 py-4 sm:px-6">
            <div>
              <p className="text-[11px] font-medium tracking-wide text-[#8a8a8a] uppercase">
                Đơn giá
              </p>
              <p className="mt-0.5 text-2xl font-bold tracking-tight text-[#ee0033]">
                {activeItem.price}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                nativeButton={false}
                render={<Link href={`/lien-he?goi=${activeItem.slug}`} />}
                size="sm"
                className="rounded-full bg-[#ee0033] px-5 text-white hover:bg-[#d4002d]"
              >
                Đăng ký tư vấn
              </Button>
              <Button
                nativeButton={false}
                render={<Link href={`/goi-cuoc/${activeItem.slug}`} />}
                size="sm"
                variant="outline"
                className="rounded-full border-[#ee0033]/30 bg-white px-4 text-[#333] hover:border-[#ee0033]/50 hover:bg-[#fff7f8] hover:text-[#ee0033]"
              >
                Chi tiết
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-3 border-t border-[#ee0033]/10">
            {items.map((item) => {
              const active = item.slug === activeItem.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setSelectedSlug(item.slug)}
                  className={cn(
                    "border-r border-[#ee0033]/10 px-3 py-3 text-left transition last:border-r-0",
                    active
                      ? "bg-[#ee0033] text-white"
                      : "bg-white text-[#555] hover:bg-[#fff7f8] hover:text-[#ee0033]"
                  )}
                >
                  <span className="block text-xs font-semibold sm:text-sm">
                    {shortSwitcherLabel(item)}
                  </span>
                  <span
                    className={cn(
                      "mt-0.5 block text-[11px]",
                      active ? "text-white/85" : "text-[#8a8a8a]"
                    )}
                  >
                    {item.price}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-3 sm:mt-4">
          <Link
            href={activeTab.href}
            className="text-sm font-semibold text-[#ee0033] transition hover:text-[#d4002d]"
          >
            Xem tất cả gói {activeTab.label}
          </Link>
        </div>
    </SectionShell>
  );
}
