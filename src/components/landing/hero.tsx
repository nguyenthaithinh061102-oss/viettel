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
    <section className="relative isolate min-h-[28rem] overflow-hidden text-white sm:min-h-[34rem] lg:min-h-[38rem]">
      <Image
        src="/seed/home-internet.jpg"
        alt="Internet Fiber Viettel cho không gian gia đình hiện đại"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_35%]"
      />

      {/* Gradient blur behind copy */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-[78%] sm:w-[68%]"
        style={{
          maskImage:
            "linear-gradient(to right, black 0%, black 55%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, black 0%, black 55%, transparent 100%)",
        }}
      >
        <Image
          src="/seed/home-internet.jpg"
          alt=""
          fill
          priority
          sizes="80vw"
          className="scale-125 object-cover object-[center_35%] blur-xl brightness-75"
        />
      </div>

      {/* Strong left scrim for contrast */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(11,18,32,0.92) 0%, rgba(11,18,32,0.78) 32%, rgba(11,18,32,0.35) 58%, transparent 78%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-[#0b1220]/65 via-transparent to-[#0b1220]/30"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_45%_55%_at_88%_42%,rgba(238,0,51,0.28),transparent_65%)]"
      />

      <div className="relative mx-auto flex w-full max-w-6xl items-end px-4 py-10 sm:items-center sm:px-6 sm:py-16 lg:min-h-[38rem] lg:py-20">
        <div className="max-w-xl">
          <BlurFade delay={0.05}>
            <p className="mb-2 text-sm font-semibold tracking-wide text-[#ff8aa3] sm:mb-4 sm:text-base">
              Internet từ 195.000đ/tháng
            </p>
          </BlurFade>

          <BlurFade delay={0.12}>
            <h1 className="text-3xl font-semibold tracking-tight text-white [text-shadow:0_2px_28px_rgba(0,0,0,0.7)] sm:text-5xl md:text-[3.35rem] md:leading-[1.08]">
              Lắp mạng Viettel{" "}
              <span className="text-[#ff8aa3]">tận nơi</span>
            </h1>
          </BlurFade>

          <BlurFade delay={0.2}>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.65)] sm:mt-5 sm:text-lg">
              Internet · Truyền hình · Camera — bảng giá rõ, khảo sát miễn phí
              trong khu vực phụ trách. Hotline 0979.243.365.
            </p>
          </BlurFade>

          <BlurFade delay={0.26}>
            <div className="mt-3 flex flex-wrap gap-2 sm:mt-5">
              {heroServices.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="rounded-full border border-white/30 bg-[#0b1220]/55 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm transition hover:border-[#ee0033]/60 hover:bg-[#ee0033]/35 sm:px-3.5 sm:py-1.5 sm:text-sm"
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
                className="border-white/45 bg-[#0b1220]/45 px-5 text-white backdrop-blur-sm hover:bg-white/15 hover:text-white"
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
