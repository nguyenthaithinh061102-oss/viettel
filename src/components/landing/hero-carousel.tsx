"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const slides = [
  {
    id: "wifi7",
    eyebrow: "Modem Wi-Fi 7 thế hệ mới",
    title: "Internet siêu tốc 1–2 Gbps",
    subtitle: "Không đóng trước · Không đặt cọc · Lắp đặt nhanh",
    cta: "Xem gói Wi-Fi 7",
    href: "/internet#wifi7-1g",
    accent: "from-[#7a0019] via-[#ee0033] to-[#ff6b81]",
  },
  {
    id: "wifi6",
    eyebrow: "Khu vực xã / ngoại thành",
    title: "Gói NETVT & MESHVT Wi-Fi 6",
    subtitle: "Từ 195.000đ/tháng · Combo truyền hình App/Box",
    cta: "Xem bảng giá xã",
    href: "/internet#wifi6-xa",
    accent: "from-[#1a1a2e] via-[#3b0a16] to-[#ee0033]",
  },
  {
    id: "dn",
    eyebrow: "Internet doanh nghiệp FTTH",
    title: "PRO · MESHPRO · VIP · F-series",
    subtitle: "IP động / IP tĩnh · Giá đã gồm VAT · Hòa mạng 300.000đ",
    cta: "Xem gói doanh nghiệp",
    href: "/internet#dn-nho",
    accent: "from-[#0b1220] via-[#1a2744] to-[#ee0033]",
  },
];

export function HeroCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const slide = slides[index] ?? slides[0];

  return (
    <section className="bg-[#f5f6f8] pt-4 pb-2 sm:pt-6">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div
          className={cn(
            "relative overflow-hidden rounded-2xl bg-gradient-to-br text-white shadow-[0_16px_48px_rgba(11,18,32,0.18)] sm:rounded-3xl",
            slide.accent
          )}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle at 85% 20%, rgba(255,255,255,0.35), transparent 40%), radial-gradient(circle at 15% 80%, rgba(0,0,0,0.25), transparent 45%)",
            }}
          />

          <div className="relative grid min-h-[320px] items-center gap-6 px-6 py-10 sm:min-h-[380px] sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:px-12 lg:py-12">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-white/80 uppercase">
                {slide.eyebrow}
              </p>
              <h1 className="mt-3 max-w-xl text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                {slide.title}
              </h1>
              <p className="mt-4 max-w-lg text-sm text-white/80 sm:text-base">
                {slide.subtitle}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  nativeButton={false}
                  render={<Link href={slide.href} />}
                  size="lg"
                  className="bg-white px-5 text-[#ee0033] hover:bg-white/90"
                >
                  {slide.cta}
                </Button>
                <Button
                  nativeButton={false}
                  render={<Link href="/lien-he" />}
                  size="lg"
                  variant="outline"
                  className="border-white/40 bg-transparent px-5 text-white hover:bg-white/10 hover:text-white"
                >
                  Đăng ký tư vấn
                </Button>
              </div>
            </div>

            <div className="relative mx-auto hidden max-w-[300px] lg:block">
              <Image
                src="/seed/wifi7-modem.jpg"
                alt=""
                width={480}
                height={480}
                loading="lazy"
                className="h-auto w-full object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
              />
            </div>
          </div>

          <div className="absolute bottom-4 left-4 flex items-center gap-2 sm:bottom-5 sm:left-6">
            {slides.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  i === index ? "w-8 bg-white" : "w-2 bg-white/45 hover:bg-white/70"
                )}
              />
            ))}
          </div>

          <div className="absolute right-4 bottom-4 flex gap-2 sm:right-6 sm:bottom-5">
            <button
              type="button"
              aria-label="Slide trước"
              onClick={() =>
                setIndex((current) =>
                  current === 0 ? slides.length - 1 : current - 1
                )
              }
              className="flex size-9 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white backdrop-blur hover:bg-black/35"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Slide sau"
              onClick={() =>
                setIndex((current) => (current + 1) % slides.length)
              }
              className="flex size-9 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white backdrop-blur hover:bg-black/35"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
