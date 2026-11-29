import Link from "next/link";
import { ArrowRight, Building2, Wifi } from "lucide-react";
import { BlurFade } from "@/components/landing/blur-fade";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const promoItems = [
  {
    href: "/internet#wifi6-xa",
    title: "Internet Wi-Fi 6",
    headline: "Xã / ngoại thành\nNETVT & MESHVT",
    description:
      "Áp dụng địa bàn xã/ngoại thành. Ưu đãi khi đóng trước 6 tháng (phí thu 200k) hoặc 12 tháng (phí thu 100k + tặng 1 tháng).",
    points: ["ONT Wi-Fi 6 / Mesh", "Có combo truyền hình", "Đóng trước 6–12 tháng"],
    badge: "Wi-Fi 6 · Xã",
    icon: Wifi,
    accent: "from-[#ee0033] via-[#c4002a] to-[#7a0019]",
    pattern:
      "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.25), transparent 45%), radial-gradient(circle at 80% 70%, rgba(255,200,210,0.2), transparent 40%)",
  },
  {
    href: "/internet#wifi7-1g",
    title: "Internet Wi-Fi 7",
    headline: "Modem thế hệ mới\n1–2 Gbps",
    description:
      "GIGA / GigaPro / GigaVip: không đóng trước, không đặt cọc, lắp đặt nhanh theo chương trình.",
    points: ["Không đóng trước", "Không đặt cọc", "Modem Wi-Fi 7"],
    badge: "Wi-Fi 7",
    icon: Wifi,
    accent: "from-[#1a1a2e] via-[#2d132c] to-[#ee0033]",
    pattern:
      "radial-gradient(circle at 70% 25%, rgba(238,0,51,0.45), transparent 40%), linear-gradient(135deg, rgba(255,255,255,0.08), transparent)",
  },
  {
    href: "/internet#dn-nho",
    title: "Internet doanh nghiệp",
    headline: "PRO · VIP · F-series\nIP động / IP tĩnh",
    description:
      "Bảng FTTH DN: giá đã gồm VAT. Phí hòa mạng 300.000đ khi lắp mới.",
    points: ["Giá gồm VAT", "Hòa mạng 300.000đ", "IP động hoặc tĩnh"],
    badge: "Doanh nghiệp",
    icon: Building2,
    accent: "from-[#3b0a16] via-[#ee0033] to-[#ff6b81]",
    pattern:
      "radial-gradient(circle at 30% 80%, rgba(255,255,255,0.18), transparent 40%), radial-gradient(circle at 90% 10%, rgba(255,180,0,0.25), transparent 35%)",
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
          {promoItems.map((item, index) => (
            <BlurFade key={item.href} delay={0.08 * (index + 1)}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#8b0000]/25 bg-white shadow-[0_12px_40px_rgba(26,26,26,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_48px_rgba(238,0,51,0.12)]">
                <div
                  className={`relative flex min-h-[160px] flex-col justify-between bg-gradient-to-br ${item.accent} p-5 text-white`}
                  style={{ backgroundImage: item.pattern }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium tracking-wide backdrop-blur-sm">
                      {item.badge}
                    </span>
                    <span className="flex size-9 items-center justify-center rounded-full bg-white/15">
                      <item.icon className="size-4" />
                    </span>
                  </div>
                  <p className="mt-6 whitespace-pre-line text-lg font-semibold leading-snug tracking-tight">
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
          ))}
        </div>
      </div>
    </section>
  );
}
