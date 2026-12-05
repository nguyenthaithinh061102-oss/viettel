"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { BlurFade } from "@/components/landing/blur-fade";
import { Button } from "@/components/ui/button";
import { usePublicContact } from "@/components/site/package-edits-provider";
import {
  getCategoryStartingPrice,
  trustPoints,
} from "@/lib/content/landing";
import { seedImages } from "@/lib/content/promo-images";

export function Hero() {
  const contactInfo = usePublicContact();
  const tel = contactInfo.phone.replace(/\s/g, "");
  const fromPrice = getCategoryStartingPrice("internet");

  return (
    <section className="border-b border-line bg-white">
      <div className="mx-auto grid w-full max-w-[1264px] items-center gap-8 px-5 py-10 md:grid-cols-2 md:gap-12 md:px-12 md:py-16 lg:py-20">
        <div className="min-w-0">
          <BlurFade delay={0.05}>
            <h1 className="text-3xl font-bold tracking-tight text-[#14181f] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              Lắp mạng Viettel{" "}
              <span className="font-bold text-[#ee0033]">tận nơi</span>
            </h1>
          </BlurFade>

          <BlurFade delay={0.1}>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#4b5563]">
              <span className="font-semibold text-[#14181f]">Internet</span>
              {" · "}
              <span className="font-semibold text-[#14181f]">Truyền hình</span>
              {" · "}
              <span className="font-semibold text-[#14181f]">Camera</span>
              {" - bảng giá rõ, nhận đăng ký toàn quốc, kiểm tra phủ sóng theo địa chỉ."}
              <br />
              Số tư vấn viên{" "}
              <span className="font-semibold text-[#ee0033]">
                {contactInfo.phone}
              </span>
              .
            </p>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-[#4b5563] sm:text-[15px]">
              {trustPoints.map((point, index) => (
                <span key={point.title}>
                  {index > 0 ? (
                    <span className="mx-1.5 text-[#4b5563]/40" aria-hidden>
                      ·
                    </span>
                  ) : null}
                  <span className="font-semibold text-[#14181f]">
                    {point.title}
                  </span>
                </span>
              ))}
            </p>
            <p className="mt-3 text-sm font-semibold tracking-wide text-[#14181f] sm:text-[15px] max-md:text-base">
              Internet{" "}
              <span className="font-bold text-[#ee0033]">
                từ {fromPrice}/tháng
              </span>
            </p>
          </BlurFade>

          <BlurFade delay={0.22}>
            <div className="mt-6 flex flex-wrap gap-3 max-md:flex-col">
              <Button
                nativeButton={false}
                render={<Link href={`tel:${tel}`} />}
                size="lg"
                className="bg-[#ee0033] px-5 text-white hover:bg-[#c8101b] max-md:w-full"
              >
                <Phone className="size-4" />
                Gọi {contactInfo.phone}
              </Button>
              <Button
                nativeButton={false}
                render={
                  <Link
                    href={`https://zalo.me/${contactInfo.zalo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                size="lg"
                variant="outline"
                className="border-line bg-white px-5 text-[#14181f] hover:border-[#ee0033]/40 hover:bg-[#fff5f5] hover:text-[#ee0033] max-md:w-full"
              >
                Chat Zalo
              </Button>
              <Button
                nativeButton={false}
                render={<Link href="/internet" />}
                size="lg"
                variant="outline"
                className="border-line bg-white px-5 text-[#14181f] hover:border-[#ee0033]/40 hover:bg-[#fff5f5] hover:text-[#ee0033] max-md:w-full"
              >
                Xem bảng giá
              </Button>
            </div>
          </BlurFade>
        </div>

        <BlurFade delay={0.12} className="relative max-md:order-first">
          <div className="relative aspect-[700/427] overflow-hidden rounded-2xl bg-surface">
            <Image
              src={seedImages.landingHeroWifi6}
              alt="Tốc độ vượt trội, trải nghiệm tối ưu - băng thông 300Mbps trở lên"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain object-center"
            />
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
