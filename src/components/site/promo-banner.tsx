import Link from "next/link";
import { ArrowRight, Building2, Check, Router, Wifi } from "lucide-react";
import { BlurFade } from "@/components/landing/blur-fade";
import { SectionShell } from "@/components/landing/section-shell";

const promoItems = [
  {
    href: "/internet#wifi6-xa",
    title: "Wi‑Fi 6 · Nhà ở",
    audience: "Xã / ngoại thành",
    summary: "NETVT & MESHVT — ưu đãi khi đóng trước 6–12 tháng.",
    points: ["ONT Wi‑Fi 6 / Mesh", "Có combo truyền hình", "Phí thu giảm khi đóng trước"],
    icon: Wifi,
    tone: "warm" as const,
  },
  {
    href: "/internet#wifi7-1g",
    title: "Wi‑Fi 7 · Nhà ở",
    audience: "1–2 Gbps",
    summary: "GIGA / Pro / Vip — không đóng trước, không đặt cọc.",
    points: ["Modem Wi‑Fi 7", "Lắp đặt nhanh", "Không đặt cọc"],
    icon: Router,
    tone: "dark" as const,
  },
  {
    href: "/internet#dn-nho",
    title: "Doanh nghiệp",
    audience: "IP động / IP tĩnh",
    summary: "PRO · VIP · F-series — giá đã gồm VAT.",
    points: ["Hòa mạng 300.000đ", "IP động hoặc tĩnh", "Phù hợp văn phòng"],
    icon: Building2,
    tone: "red" as const,
  },
];

const toneHeader = {
  warm: "bg-gradient-to-r from-[#fff0f3] to-[#ffe9ef] text-[#111]",
  dark: "bg-gradient-to-r from-[#fff7f8] to-white text-[#111]",
  red: "bg-[#ee0033] text-white",
} as const;

export function PromoBanner() {
  return (
    <SectionShell tone="white" band="main">
      <BlurFade>
        <h2 className="text-xl font-semibold tracking-tight text-[#0b1220] sm:text-3xl">
          Chọn đúng dòng lắp đặt Internet
        </h2>
        <p className="mt-1 max-w-2xl text-sm text-muted-foreground sm:mt-2 sm:text-base">
          Ba điều kiện lắp khác nhau trong cùng dịch vụ Internet — không phải 3
          dịch vụ mới.
        </p>
      </BlurFade>

      <div className="mt-5 grid gap-3 sm:mt-8 sm:gap-4 md:grid-cols-3">
        {promoItems.map((item, index) => (
          <BlurFade key={item.href} delay={0.06 * (index + 1)}>
            <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#ee0033]/15 bg-white shadow-sm transition hover:border-[#ee0033]/35 hover:shadow-[0_14px_36px_-24px_rgba(238,0,51,0.45)]">
              <div
                className={`flex items-center justify-between gap-3 border-b border-[#ee0033]/10 px-4 py-3.5 sm:px-5 ${toneHeader[item.tone]}`}
              >
                <div className="min-w-0">
                  <p
                    className={
                      item.tone === "red"
                        ? "text-[11px] font-medium tracking-wide text-white/75 uppercase"
                        : "text-[11px] font-medium tracking-wide text-[#ee0033] uppercase"
                    }
                  >
                    {item.audience}
                  </p>
                  <h3 className="mt-0.5 text-base font-semibold tracking-tight sm:text-lg">
                    {item.title}
                  </h3>
                </div>
                <span
                  className={
                    item.tone === "red"
                      ? "flex size-9 shrink-0 items-center justify-center rounded-full bg-white/15"
                      : "flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-[#ee0033] shadow-sm"
                  }
                >
                  <item.icon className="size-4" />
                </span>
              </div>

              <div className="flex flex-1 flex-col px-4 py-4 sm:px-5">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>
                <ul className="mt-3 space-y-2">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm text-[#0b1220]"
                    >
                      <Check
                        className="mt-0.5 size-3.5 shrink-0 text-[#ee0033]"
                        strokeWidth={3}
                      />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link
                  href={item.href}
                  className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-[#ee0033] transition hover:text-[#d4002d]"
                >
                  Xem bảng giá
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </article>
          </BlurFade>
        ))}
      </div>
    </SectionShell>
  );
}
