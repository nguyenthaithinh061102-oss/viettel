"use client";

import Link from "next/link";
import { useState } from "react";
import { SectionShell } from "@/components/landing/section-shell";
import { PackageCard } from "@/components/site/package-card";
import { useDbPackages } from "@/components/site/package-edits-provider";
import type { ServicePackage } from "@/lib/content";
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

function withLiveItems(
  tab: HomePackageTab | undefined,
  live: ReturnType<typeof useDbPackages>
) {
  if (!tab) return tab;
  if (!live || live.length === 0) return tab;
  return { ...tab, items: live.slice(0, 3) };
}

export function HomePackageTabs({ tabs }: HomePackageTabsProps) {
  const liveInternet = useDbPackages("internet");
  const liveTv = useDbPackages("truyen-hinh");
  const liveCamera = useDbPackages("camera");
  const resolved = tabs
    .map((tab) => {
      if (tab.value === "internet") return withLiveItems(tab, liveInternet);
      if (tab.value === "tv") return withLiveItems(tab, liveTv);
      if (tab.value === "camera") return withLiveItems(tab, liveCamera);
      return tab;
    })
    .filter((tab): tab is HomePackageTab => Boolean(tab && tab.items.length > 0));
  const [service, setService] = useState(resolved[0]?.value ?? "internet");
  const activeTab = resolved.find((tab) => tab.value === service) ?? resolved[0];

  if (!activeTab) return null;

  return (
    <SectionShell
      id="goi-cuoc"
      tone="muted"
      title="Gói cước đang áp dụng"
      description="Giá tham khảo đã gồm VAT theo bảng công bố. Chi phí hòa mạng / phát sinh (nếu có) xác nhận sau khảo sát địa chỉ."
    >
      <div className="mb-5 flex gap-1.5 overflow-x-auto pb-1 sm:mb-6 sm:flex-wrap sm:gap-2">
        {resolved.map((tab) => {
          const active = tab.value === activeTab.value;
          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => setService(tab.value)}
              className={cn(
                "min-h-11 shrink-0 rounded-full px-3.5 text-sm font-semibold transition active:brightness-95 sm:px-5",
                active
                  ? "bg-[#ee0033] text-white shadow-sm"
                  : "border border-line bg-white text-ink hover:border-[#ee0033]/30 hover:bg-[#fff5f5] hover:text-[#ee0033]"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3">
        {activeTab.items.map((item) => (
          <PackageCard key={item.slug} item={item} />
        ))}
      </div>

      <div className="mt-5 sm:mt-6">
        <Link
          href={activeTab.href}
          className="text-sm font-semibold text-[#ee0033] transition hover:text-[#c8101b]"
        >
          Xem tất cả gói {activeTab.label}
        </Link>
      </div>
    </SectionShell>
  );
}
