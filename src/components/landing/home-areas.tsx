"use client";

import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { BlurFade } from "@/components/landing/blur-fade";
import { SectionShell } from "@/components/landing/section-shell";
import { Button } from "@/components/ui/button";
import { usePublicContact } from "@/components/site/package-edits-provider";
import { homeCoverageHubs } from "@/lib/content/landing";

export function HomeAreas() {
  const contactInfo = usePublicContact();
  const tel = contactInfo.phone.replace(/\s/g, "");

  return (
    <SectionShell
      id="khu-vuc"
      tone="muted"
      title="Lắp đặt trên toàn quốc"
      description="Gửi địa chỉ để kiểm tra phủ sóng Viettel Fiber và xếp lịch khảo sát. Thời gian lắp phụ thuộc hạ tầng từng khu vực."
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
      <div className="phone-h-scroll grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {homeCoverageHubs.map((hub, index) => (
          <BlurFade key={hub.name} delay={0.05 * (index + 1)}>
            <Link
              href={hub.href}
              className="group flex h-full flex-col rounded-2xl border border-line bg-white p-4 transition hover:border-brand/30 hover:bg-brand-soft/40 md:p-5 max-md:flex-row max-md:items-center max-md:gap-3 max-md:p-3"
            >
              <div className="flex items-start justify-between gap-3 max-md:contents">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white max-md:size-8">
                  <MapPin className="size-4" />
                </span>
                <ArrowRight className="size-4 text-body transition group-hover:translate-x-0.5 group-hover:text-brand max-md:order-last max-md:shrink-0" />
              </div>
              <div className="min-w-0 max-md:flex-1">
                <p className="mt-3 text-xs font-medium tracking-wide text-body uppercase max-md:mt-0">
                  {hub.region}
                </p>
                <h3 className="mt-1 text-lg font-semibold tracking-tight text-ink max-md:mt-0.5 max-md:text-base">
                  {hub.name}
                </h3>
              </div>
              <p className="mt-auto pt-3 text-sm font-medium text-brand max-md:mt-0 max-md:shrink-0 max-md:pt-0 max-md:text-xs">
                Kiểm tra địa chỉ
              </p>
            </Link>
          </BlurFade>
        ))}
      </div>

      <div className="mt-5 sm:mt-6">
        <Link
          href="/khu-vuc"
          className="text-sm font-semibold text-brand transition hover:text-brand-hover"
        >
          Xem danh sách khu vực chi tiết
        </Link>
      </div>
    </SectionShell>
  );
}
