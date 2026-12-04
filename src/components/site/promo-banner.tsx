import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/landing/blur-fade";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function Wifi6Scene() {
  return (
    <svg viewBox="0 0 148 112" className="h-28 w-40" aria-hidden>
      <path d="M6 102h136" stroke="#1a1a1a" strokeWidth="2" />
      <path d="M26 102V30" stroke="#1a1a1a" strokeWidth="3.2" strokeLinecap="square" />
      <path d="M14 38h24" stroke="#1a1a1a" strokeWidth="3.2" strokeLinecap="square" />
      <path d="M18 30h16" stroke="#ee0033" strokeWidth="3.2" strokeLinecap="square" />
      <path d="M38 38c18 16 34 18 52 6" fill="none" stroke="#1a1a1a" strokeWidth="2" />
      <path d="M86 102V64h40v38" fill="#fff" stroke="#1a1a1a" strokeWidth="2.4" />
      <path d="M80 66l26-24 26 24" fill="#ee0033" stroke="#1a1a1a" strokeWidth="2.4" strokeLinejoin="miter" />
      <path d="M100 102V80h14v22" fill="#1a1a1a" />
      <path d="M78 40h8" stroke="#1a1a1a" strokeWidth="2" />
      <path d="M96 28c7-7 18-7 25 0" fill="none" stroke="#ee0033" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M90 20c12-12 32-12 44 0" fill="none" stroke="#1a1a1a" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="108.5" cy="33" r="2.4" fill="#ee0033" />
    </svg>
  );
}

function Wifi7Scene() {
  return (
    <svg viewBox="0 0 148 112" className="h-28 w-40" aria-hidden>
      <path d="M8 100h70" stroke="#1a1a1a" strokeWidth="2" />
      <rect x="16" y="52" width="54" height="36" fill="#1a1a1a" />
      <rect x="24" y="60" width="38" height="7" fill="#ee0033" />
      <circle cx="30" cy="78" r="2.2" fill="#fff" />
      <circle cx="40" cy="78" r="2.2" fill="#fff" />
      <circle cx="50" cy="78" r="2.2" fill="#fff" />
      <path d="M28 52V30" stroke="#1a1a1a" strokeWidth="3.2" />
      <path d="M46 52V22" stroke="#1a1a1a" strokeWidth="3.2" />
      <rect x="24" y="24" width="8" height="6" fill="#ee0033" />
      <rect x="42" y="16" width="8" height="6" fill="#ee0033" />
      <path d="M24 88v10M62 88v10" stroke="#1a1a1a" strokeWidth="3.2" />
      <path d="M86 82c8-12 20-12 28 0" fill="none" stroke="#ee0033" strokeWidth="3.2" strokeLinecap="square" />
      <path d="M78 70c14-20 36-20 50 0" fill="none" stroke="#1a1a1a" strokeWidth="3.2" strokeLinecap="square" />
      <path d="M70 56c20-28 54-28 74 0" fill="none" stroke="#ee0033" strokeWidth="3.2" strokeLinecap="square" />
    </svg>
  );
}

function BusinessScene() {
  return (
    <svg viewBox="0 0 148 112" className="h-28 w-40" aria-hidden>
      <path d="M6 102h136" stroke="#1a1a1a" strokeWidth="2" />
      <path d="M22 102V26" stroke="#1a1a1a" strokeWidth="3.2" />
      <path d="M12 34h20" stroke="#1a1a1a" strokeWidth="3.2" />
      <rect x="12" y="62" width="20" height="24" fill="#ee0033" stroke="#1a1a1a" strokeWidth="2" />
      <path d="M32 74h16" stroke="#1a1a1a" strokeWidth="2" />
      <rect x="48" y="30" width="86" height="72" fill="#fff" stroke="#1a1a1a" strokeWidth="2.4" />
      <path d="M48 30h86" stroke="#ee0033" strokeWidth="5" />
      <g fill="#1a1a1a">
        <rect x="58" y="42" width="12" height="10" />
        <rect x="78" y="42" width="12" height="10" />
        <rect x="98" y="42" width="12" height="10" />
        <rect x="112" y="42" width="12" height="10" />
        <rect x="58" y="60" width="12" height="10" />
        <rect x="78" y="60" width="12" height="10" />
        <rect x="98" y="60" width="12" height="10" />
        <rect x="112" y="60" width="12" height="10" />
      </g>
      <rect x="82" y="80" width="16" height="22" fill="#1a1a1a" />
    </svg>
  );
}

const promoItems = [
  {
    href: "/internet#wifi6-xa",
    title: "Internet Wi-Fi 6",
    headline: "Xã / ngoại thành\nNETVT & MESHVT",
    description:
      "Áp dụng địa bàn xã/ngoại thành. Ưu đãi khi đóng trước 6 tháng (phí thu 200k) hoặc 12 tháng (phí thu 100k + tặng 1 tháng).",
    points: ["ONT Wi-Fi 6 / Mesh", "Có combo truyền hình", "Đóng trước 6–12 tháng"],
    badge: "Wi-Fi 6 · Xã",
    panel: "bg-[#fff4f5]",
    rule: "border-[#ee0033]",
    scene: Wifi6Scene,
  },
  {
    href: "/internet#wifi7-1g",
    title: "Internet Wi-Fi 7",
    headline: "Modem thế hệ mới\n1–2 Gbps",
    description:
      "GIGA / GigaPro / GigaVip: không đóng trước, không đặt cọc, lắp đặt nhanh theo chương trình.",
    points: ["Không đóng trước", "Không đặt cọc", "Modem Wi-Fi 7"],
    badge: "Wi-Fi 7",
    panel: "bg-[#f3f4f6]",
    rule: "border-[#1a1a1a]",
    scene: Wifi7Scene,
  },
  {
    href: "/internet#dn-nho",
    title: "Internet doanh nghiệp",
    headline: "PRO · VIP · F-series\nIP động / IP tĩnh",
    description:
      "Bảng FTTH DN: giá đã gồm VAT. Phí hòa mạng 300.000đ khi lắp mới.",
    points: ["Giá gồm VAT", "Hòa mạng 300.000đ", "IP động hoặc tĩnh"],
    badge: "Doanh nghiệp",
    panel: "bg-[#f6f1e6]",
    rule: "border-[#8b0000]",
    scene: BusinessScene,
  },
];

const outlinePillClass =
  "h-10 w-full rounded-full border border-[#8b0000] bg-transparent px-5 text-xs font-semibold tracking-[0.12em] text-[#8b0000] uppercase transition hover:bg-[#ee0033] hover:border-[#ee0033] hover:text-white";

export function PromoBanner() {
  return (
    <section className="relative overflow-hidden border-y bg-[#f7f4f5] py-16 sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 50% 40% at 10% 0%, rgba(238,0,51,0.08), transparent), radial-gradient(ellipse 40% 35% at 90% 100%, rgba(238,0,51,0.06), transparent)",
        }}
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
        <BlurFade>
          <div className="mx-auto max-w-3xl text-center">
            <Badge className="mb-4 bg-[#ee0033] text-white hover:bg-[#ee0033]">
              Điều kiện theo từng dòng
            </Badge>
            <h2 className="text-3xl font-bold tracking-[0.08em] text-[#1a1a1a] uppercase sm:text-4xl">
              Ưu đãi & điều kiện lắp
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#ee0033]" />
            <p className="mt-5 text-sm leading-relaxed text-[#5c5c5c] sm:text-base">
              Mỗi dòng sản phẩm có điều kiện riêng — chọn đúng Wi‑Fi 6 xã, Wi‑Fi
              7 hoặc doanh nghiệp trước khi đăng ký.
            </p>
          </div>
        </BlurFade>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {promoItems.map((item, index) => {
            const Scene = item.scene;

            return (
              <BlurFade key={item.href} delay={0.08 * (index + 1)}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#8b0000]/25 bg-white shadow-[0_12px_40px_rgba(26,26,26,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_48px_rgba(238,0,51,0.12)]">
                  <div className={`border-b-4 px-5 pt-4 pb-5 ${item.panel} ${item.rule}`}>
                    <span className="inline-flex rounded-full bg-white px-3 py-1 text-[11px] font-semibold tracking-wide text-[#1a1a1a] ring-1 ring-black/10">
                      {item.badge}
                    </span>
                    <div className="mt-3 flex justify-center">
                      <Scene />
                    </div>
                    <p className="mt-2 whitespace-pre-line text-lg font-semibold leading-snug tracking-tight text-[#1a1a1a]">
                      {item.headline}
                    </p>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-sm font-bold tracking-[0.14em] text-[#1a1a1a] uppercase">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5c5c5c]">
                      {item.description}
                    </p>
                    <ul className="mt-4 space-y-1.5 text-sm text-[#3d3d3d]">
                      {item.points.map((point) => (
                        <li key={point} className="flex items-center gap-2">
                          <span className="size-1.5 rounded-full bg-[#ee0033]" />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-6">
                      <Button
                        nativeButton={false}
                        render={<Link href={item.href} />}
                        className={outlinePillClass}
                      >
                        Xem bảng giá
                        <ArrowRight className="size-3.5" />
                      </Button>
                    </div>
                  </div>
                </article>
              </BlurFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
