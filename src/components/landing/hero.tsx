"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BlurFade } from "@/components/landing/blur-fade";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0b1220] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 78% 45%, rgba(238,0,51,0.38), transparent 58%), radial-gradient(ellipse 45% 40% at 12% 75%, rgba(56,120,255,0.16), transparent 50%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.1]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 40%, black, transparent)",
        }}
      />

      <div className="relative mx-auto grid min-h-[28rem] w-full max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:min-h-[32rem] lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:py-16">
        <div className="order-2 lg:order-1">
          <BlurFade delay={0.05}>
            <p className="mb-4 text-sm font-medium tracking-[0.2em] text-[#ff4d6d] uppercase">
              Viettel địa bàn
            </p>
          </BlurFade>

          <BlurFade delay={0.12}>
            <h1 className="max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-[3.35rem] md:leading-[1.08]">
              Lắp mạng, truyền hình &amp; camera{" "}
              <span className="bg-gradient-to-r from-white via-[#ffb3c1] to-[#ee0033] bg-clip-text text-transparent">
                tận nơi
              </span>
            </h1>
          </BlurFade>

          <BlurFade delay={0.22}>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/65 sm:text-lg">
              Tư vấn gói cước rõ ràng, khảo sát miễn phí, lắp đặt nhanh trong khu
              vực phụ trách. Ưu đãi lắp mới cập nhật hàng tháng.
            </p>
          </BlurFade>

          <BlurFade delay={0.32}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                nativeButton={false}
                render={<Link href="#goi-cuoc" />}
                size="lg"
                className="bg-[#ee0033] px-5 text-white hover:bg-[#d4002d]"
              >
                Xem tất cả gói
              </Button>
              <Button
                nativeButton={false}
                render={<Link href="/lien-he" />}
                size="lg"
                variant="outline"
                className="border-white/20 bg-transparent px-5 text-white hover:bg-white/10 hover:text-white"
              >
                Đăng ký tư vấn
              </Button>
            </div>
          </BlurFade>
        </div>

        <BlurFade delay={0.18} className="order-1 lg:order-2">
          <div className="relative mx-auto flex max-w-[420px] items-end justify-center lg:max-w-none">
            <div
              aria-hidden
              className="absolute bottom-[8%] left-1/2 h-[42%] w-[78%] -translate-x-1/2 rounded-[100%] bg-[#ee0033]/35 blur-3xl"
            />
            <Image
              src="/hero-mascot.png"
              alt="Linh vật Viettel — hỗ trợ lắp đặt dịch vụ"
              width={640}
              height={640}
              priority
              className="relative z-10 h-auto w-full max-w-[380px] object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)] sm:max-w-[420px] lg:max-w-[480px]"
            />
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
