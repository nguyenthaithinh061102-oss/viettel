"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BlurFade } from "@/components/landing/blur-fade";

const heroServices = [
  { href: "/internet", label: "Internet" },
  { href: "/truyen-hinh", label: "Truyền hình" },
  { href: "/camera", label: "Camera" },
] as const;

export function Hero() {
  return (
    <section className="relative isolate min-h-[28rem] overflow-hidden text-[#1a1a1a] sm:min-h-[34rem] lg:min-h-[38rem]">
      <Image
        src="/seed/home-internet.jpg"
        alt="Internet Fiber Viettel cho không gian gia đình hiện đại"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_35%]"
      />

      {/* Soft left wash + light dark tint for copy contrast */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-[#0b1220]/40 via-[#0b1220]/14 to-transparent sm:from-[#0b1220]/32 sm:via-[#0b1220]/10 sm:to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-y-0 left-0 w-[78%] bg-gradient-to-r from-[#fff7f8]/92 via-[#fff7f8]/55 to-transparent sm:w-[68%]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-white/30 via-transparent to-white/10"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_45%_55%_at_88%_42%,rgba(238,0,51,0.16),transparent_65%)]"
      />

      <div className="relative mx-auto flex w-full max-w-6xl items-end px-4 py-10 sm:items-center sm:px-6 sm:py-16 lg:min-h-[38rem] lg:py-20">
        <div className="max-w-xl">
          <BlurFade delay={0.05}>
            <p className="mb-2 text-sm font-bold tracking-wide text-[#ee0033] sm:mb-4 sm:text-base">
              Internet từ 195.000đ/tháng
            </p>
          </BlurFade>

          <BlurFade delay={0.12}>
            <h1 className="text-3xl font-bold tracking-tight text-[#111] sm:text-5xl md:text-[3.35rem] md:leading-[1.08]">
              Lắp mạng Viettel{" "}
              <span className="text-[#ee0033]">tận nơi</span>
            </h1>
          </BlurFade>

          <BlurFade delay={0.2}>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#444] sm:mt-5 sm:text-lg">
              Internet · Truyền hình · Camera — bảng giá rõ, khảo sát miễn phí
              trong khu vực phụ trách. Hotline 0978.040.606.
            </p>
          </BlurFade>

          <BlurFade delay={0.26}>
            <div className="mt-3 flex flex-wrap gap-2 sm:mt-5">
              {heroServices.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="rounded-full border border-[#ee0033]/25 bg-white/80 px-3 py-1 text-xs font-medium text-[#333] backdrop-blur-sm transition hover:border-[#ee0033]/50 hover:bg-[#fff0f3] hover:text-[#ee0033] sm:px-3.5 sm:py-1.5 sm:text-sm"
                >
                  {service.label}
                </Link>
              ))}
            </div>
          </BlurFade>

          <BlurFade delay={0.32}>
            <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3">
              <Button
                nativeButton={false}
                render={<Link href="/internet" />}
                size="lg"
                className="bg-[#ee0033] px-5 text-white hover:bg-[#d4002d]"
              >
                Xem bảng giá
              </Button>
              <Button
                nativeButton={false}
                render={<Link href="/lien-he" />}
                size="lg"
                variant="outline"
                className="border-[#ee0033]/30 bg-white/85 px-5 text-[#333] backdrop-blur-sm hover:border-[#ee0033]/50 hover:bg-[#fff7f8] hover:text-[#ee0033]"
              >
                Đăng ký tư vấn
              </Button>
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
