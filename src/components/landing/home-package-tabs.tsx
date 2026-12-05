"use client";

import Link from "next/link";
import { useState } from "react";
import { SectionShell } from "@/components/landing/section-shell";
import { PackageCard } from "@/components/site/package-card";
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

export function HomePackageTabs({ tabs }: HomePackageTabsProps) {
  const [service, setService] = useState(tabs[0]?.value ?? "internet");
  const activeTab = tabs.find((tab) => tab.value === service) ?? tabs[0];

  if (!activeTab) return null;

  return (
    <SectionShell
      id="goi-cuoc"
      tone="muted"
      title="Gói cước đang áp dụng"
      description="Giá tham khảo đã gồm VAT theo bảng công bố. Chi phí hòa mạng / phát sinh (nếu có) xác nhận sau khảo sát địa chỉ."
    >
      <div className="mb-5 flex gap-1.5 overflow-x-auto pb-1 sm:mb-6 sm:flex-wrap sm:gap-2">
        {tabs.map((tab) => {
          const active = tab.value === activeTab.value;
          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => setService(tab.value)}
              className={cn(
                "min-h-10 shrink-0 rounded-full px-3.5 text-sm font-semibold transition sm:min-h-11 sm:px-5",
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

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
