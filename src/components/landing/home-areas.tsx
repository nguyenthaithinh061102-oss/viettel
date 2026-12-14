"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { BlurFade } from "@/components/landing/blur-fade";
import { SectionShell } from "@/components/landing/section-shell";
import { Button } from "@/components/ui/button";
import { usePublicContact } from "@/components/site/package-edits-provider";
import {
  vietnamRegions,
  type RegionId,
  type RegionProvince,
} from "@/lib/content/landing";
import { cn } from "@/lib/utils";

type HomeAreasProps = {
  id?: string;
  /** Hide “Xem danh sách khu vực chi tiết” when already on /khu-vuc */
  showDetailLink?: boolean;
};

export function HomeAreas({
  id = "khu-vuc",
  showDetailLink = true,
}: HomeAreasProps) {
  const contactInfo = usePublicContact();
  const tel = contactInfo.phone.replace(/\s/g, "");
  const [selectedRegionId, setSelectedRegionId] = useState<RegionId | null>(
    "mien-bac"
  );
  const [selectedProvince, setSelectedProvince] =
    useState<RegionProvince | null>(null);

  const activeRegion =
    vietnamRegions.find((r) => r.id === selectedRegionId) ?? null;

  function handleSelectRegion(regionId: RegionId) {
    setSelectedRegionId((prev) => (prev === regionId ? null : regionId));
    setSelectedProvince(null);
  }

  return (
    <SectionShell
      id={id}
      tone="muted"
      title="Lắp đặt trên toàn quốc"
      description="Chọn khu vực để xem danh sách tỉnh/thành hỗ trợ lắp đặt Viettel Fiber, kiểm tra phủ sóng và xếp lịch khảo sát."
      actions={
        <>
          <Button
            nativeButton={false}
            render={<Link href="/lien-he" />}
            className="bg-brand text-white hover:bg-brand-hover max-md:h-9 max-md:min-h-9 max-md:px-3 max-md:text-sm"
          >
            Kiểm tra phủ sóng
            <ArrowRight className="size-4" />
          </Button>
          <Button
            nativeButton={false}
            render={<Link href={`tel:${tel}`} />}
            variant="outline"
            className="border-line bg-white text-ink hover:border-brand/40 hover:bg-brand-soft hover:text-brand max-md:h-9 max-md:min-h-9 max-md:px-3 max-md:text-sm"
          >
            <Phone className="size-4" />
            Gọi tư vấn
          </Button>
        </>
      }
    >
      <div className="grid gap-3 sm:grid-cols-3">
        {vietnamRegions.map((region, index) => {
          const active = selectedRegionId === region.id;
          return (
            <BlurFade key={region.id} delay={0.05 * (index + 1)}>
              <button
                type="button"
                aria-expanded={active}
                onClick={() => handleSelectRegion(region.id)}
                className={cn(
                  "group flex h-full w-full flex-col rounded-2xl border p-4 text-left transition sm:p-5",
                  active
                    ? "border-brand bg-white shadow-[0_12px_30px_-20px_rgba(238,0,51,0.45)] ring-1 ring-brand/20"
                    : "border-line bg-white hover:border-brand/35 hover:bg-brand-soft/30"
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={cn(
                      "flex size-10 shrink-0 items-center justify-center rounded-xl transition",
                      active
                        ? "bg-brand text-white"
                        : "bg-brand-soft text-brand group-hover:bg-brand group-hover:text-white"
                    )}
                  >
                    <MapPin className="size-5" aria-hidden />
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition",
                      active
                        ? "bg-brand-soft text-brand"
                        : "bg-surface text-body"
                    )}
                  >
                    {region.provinces.length} tỉnh/thành
                    <ChevronDown
                      aria-hidden
                      className={cn(
                        "size-3.5 transition-transform duration-200",
                        active && "rotate-180"
                      )}
                    />
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink">
                  {region.name}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-body">
                  {region.summary}
                </p>
                <p className="mt-auto pt-3 text-xs font-semibold text-brand">
                  {active ? "Đang hiển thị danh sách" : "Bấm để xem tỉnh/thành"}
                </p>
              </button>
            </BlurFade>
          );
        })}
      </div>

      {activeRegion ? (
        <div className="mt-4 rounded-2xl border border-line bg-white p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
            <div>
              <h3 className="text-base font-semibold text-ink sm:text-lg">
                Các tỉnh/thành thuộc {activeRegion.name}
              </h3>
              <p className="text-xs text-body sm:text-sm">
                Bấm vào tỉnh/thành để xem thông tin hỗ trợ lắp đặt và nhận báo
                giá nhanh.
              </p>
            </div>
            <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
              {activeRegion.provinces.length} tỉnh/thành
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {activeRegion.provinces.map((province) => {
              const isSelected = selectedProvince?.slug === province.slug;
              return (
                <button
                  key={province.slug}
                  type="button"
                  onClick={() =>
                    setSelectedProvince((prev) =>
                      prev?.slug === province.slug ? null : province
                    )
                  }
                  className={cn(
                    "group flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-sm font-medium transition",
                    isSelected
                      ? "border-brand bg-brand-soft/60 text-brand shadow-xs"
                      : "border-line bg-[#fcfbfa] text-ink hover:border-brand/40 hover:bg-brand-soft/40 hover:text-brand"
                  )}
                >
                  <span className="truncate">{province.name}</span>
                  <ArrowRight
                    aria-hidden
                    className={cn(
                      "size-3.5 shrink-0 transition",
                      isSelected
                        ? "translate-x-0.5 text-brand"
                        : "text-body/60 group-hover:translate-x-0.5 group-hover:text-brand"
                    )}
                  />
                </button>
              );
            })}
          </div>

          {selectedProvince ? (
            <div className="mt-5 rounded-xl border border-brand/25 bg-[#fff8f9] p-4 sm:p-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="size-3.5" aria-hidden />
                      Hỗ trợ lắp đặt Viettel Fiber
                    </span>
                    <span className="text-xs font-medium text-body">
                      {activeRegion.name}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-ink sm:text-lg">
                    Lắp mạng Viettel tại {selectedProvince.name}
                  </h4>
                  <p className="text-sm text-body">
                    Cước Internet Wi-Fi 6 từ{" "}
                    <strong className="text-ink">195.000đ/tháng</strong>{" "}
                    (ngoại thành) ·{" "}
                    <strong className="text-ink">235.000đ/tháng</strong> (nội
                    thành), đã gồm VAT. Khảo sát hạ tầng miễn phí, lắp đặt trong
                    24–48 giờ làm việc tùy khu vực.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <Link
                    href={selectedProvince.href}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-brand px-4 text-sm font-semibold text-white transition hover:bg-brand-hover"
                  >
                    Đăng ký tại {selectedProvince.name}
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                  <a
                    href={`tel:${tel}`}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-line bg-white px-3.5 text-sm font-semibold text-ink transition hover:border-brand/40 hover:text-brand"
                  >
                    <Phone className="size-4" aria-hidden />
                    {contactInfo.phone}
                  </a>
                  <a
                    href={`https://zalo.me/${contactInfo.zalo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#0068ff]/25 bg-[#0068ff]/5 px-3.5 text-sm font-semibold text-[#0068ff] transition hover:bg-[#0068ff]/10"
                  >
                    <MessageCircle className="size-4" aria-hidden />
                    Chat Zalo
                  </a>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      {showDetailLink ? (
        <div className="mt-5 sm:mt-6">
          <Link
            href="/khu-vuc"
            className="text-sm font-semibold text-brand transition hover:text-brand-hover"
          >
            Xem danh sách khu vực chi tiết
          </Link>
        </div>
      ) : null}
    </SectionShell>
  );
}
