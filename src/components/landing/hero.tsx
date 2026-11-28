"use client";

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
            "radial-gradient(ellipse 70% 55% at 70% 20%, rgba(238,0,51,0.35), transparent 55%), radial-gradient(ellipse 50% 40% at 15% 80%, rgba(56,120,255,0.18), transparent 50%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black, transparent)",
        }}
      />

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl flex-col justify-center px-4 py-20 sm:px-6">
        <BlurFade delay={0.05}>
          <p className="mb-4 text-sm font-medium tracking-[0.2em] text-[#ff4d6d] uppercase">
            Viettel Digital
          </p>
        </BlurFade>

        <BlurFade delay={0.15}>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            Kết nối thông minh cho{" "}
            <span className="bg-gradient-to-r from-white via-[#ffb3c1] to-[#ee0033] bg-clip-text text-transparent">
              mọi khoảnh khắc
            </span>
          </h1>
        </BlurFade>

        <BlurFade delay={0.28}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
            Internet, di động 5G và giải pháp công nghệ — trải nghiệm nhanh,
            ổn định, sẵn sàng mở rộng cùng bạn.
          </p>
        </BlurFade>

        <BlurFade delay={0.4}>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              nativeButton={false}
              render={<Link href="/san-pham" />}
              size="lg"
              className="bg-[#ee0033] px-5 text-white hover:bg-[#d4002d]"
            >
              Xem sản phẩm
            </Button>
            <Button
              nativeButton={false}
              render={<Link href="/gioi-thieu" />}
              size="lg"
              variant="outline"
              className="border-white/20 bg-transparent px-5 text-white hover:bg-white/10 hover:text-white"
            >
              Tìm hiểu thêm
            </Button>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
