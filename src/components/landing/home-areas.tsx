import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { BlurFade } from "@/components/landing/blur-fade";
import { SectionShell } from "@/components/landing/section-shell";
import { Button } from "@/components/ui/button";
import { areas, contactInfo } from "@/lib/content";

export function HomeAreas() {
  const tel = contactInfo.phone.replace(/\s/g, "");

  return (
    <SectionShell tone="muted" band="support">
      <div className="overflow-hidden rounded-2xl border border-[#ee0033]/15 bg-white shadow-sm sm:rounded-[24px]">
        <div className="relative overflow-hidden bg-gradient-to-br from-[#fff7f8] via-white to-[#ffe9ef] px-5 py-5 text-[#111] sm:px-7 sm:py-6">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-10 -right-8 size-36 rounded-full bg-[#ee0033]/15 blur-3xl"
          />
          <BlurFade>
            <div className="relative flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
              <div className="min-w-0 max-w-xl">
                <h2 className="text-xl font-bold tracking-tight sm:text-3xl">
                  Khu vực phục vụ
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#555] sm:text-base">
                  Kiểm tra địa bàn trước khi đăng ký. Đây là hỗ trợ lắp đặt —
                  không phải dịch vụ bán thêm.
                </p>
                <ul className="mt-3 flex flex-col gap-1.5 text-sm text-[#444] sm:flex-row sm:flex-wrap sm:gap-x-4 sm:gap-y-1">
                  <li className="flex items-center gap-2">
                    <span className="size-1.5 shrink-0 rounded-full bg-[#ee0033]" />
                    Khảo sát miễn phí tại địa bàn
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="size-1.5 shrink-0 rounded-full bg-[#ee0033]" />
                    Internet · Truyền hình · Camera
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="size-1.5 shrink-0 rounded-full bg-[#ee0033]" />
                    Hotline {contactInfo.phone}
                  </li>
                </ul>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2.5">
                <Button
                  nativeButton={false}
                  render={<Link href="/khu-vuc" />}
                  className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
                >
                  Tất cả khu vực
                  <ArrowRight className="size-4" />
                </Button>
                <Button
                  nativeButton={false}
                  render={<Link href={`tel:${tel}`} />}
                  variant="outline"
                  className="border-[#ee0033]/30 bg-white text-[#333] hover:border-[#ee0033]/50 hover:bg-[#fff7f8] hover:text-[#ee0033]"
                >
                  <Phone className="size-4" />
                  Gọi tư vấn
                </Button>
              </div>
            </div>
          </BlurFade>
        </div>

        <div className="grid gap-px bg-[#ffe9ef] sm:grid-cols-2">
          {areas.map((area, index) => (
            <BlurFade key={area.slug} delay={0.05 * (index + 1)}>
              <Link
                href={`/khu-vuc/${area.slug}`}
                className="group flex h-full flex-col bg-white p-4 transition hover:bg-[#fff7f8] sm:p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-[#ee0033]/10 text-[#ee0033] transition group-hover:bg-[#ee0033] group-hover:text-white">
                    <MapPin className="size-4" />
                  </span>
                  <ArrowRight className="size-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-[#ee0033]" />
                </div>
                <p className="mt-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  {area.district}
                </p>
                <h3 className="mt-1 text-lg font-semibold tracking-tight text-[#0b1220]">
                  {area.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                  {area.wards.slice(0, 3).join(", ")}
                  {area.wards.length > 3 ? "…" : ""}
                </p>
                <p className="mt-auto pt-3 text-sm font-medium text-[#ee0033]">
                  Xem chi tiết
                </p>
              </Link>
            </BlurFade>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
