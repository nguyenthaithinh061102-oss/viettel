import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contactInfo } from "@/lib/content/contact";
import {
  getCategoryStartingPrice,
  trustPoints,
} from "@/lib/content/landing";

const HERO_SM = "/seed/landing-hero-speed-400.webp";
const HERO_MD = "/seed/landing-hero-speed.webp";
const HERO_SRCSET = `${HERO_SM} 384w, ${HERO_MD} 640w`;
const HERO_SIZES = "(max-width: 768px) 92vw, 560px";

/** Server Component — static WebP LCP sized for mobile display (~372px). */
export function Hero() {
  const tel = contactInfo.phone.replace(/\s/g, "");
  const fromPrice = getCategoryStartingPrice("internet");

  return (
    <section className="border-b border-line bg-white">
      <link
        rel="preload"
        as="image"
        href={HERO_SM}
        imageSrcSet={HERO_SRCSET}
        imageSizes={HERO_SIZES}
        type="image/webp"
        fetchPriority="high"
      />
      <div className="mx-auto grid w-full max-w-[1264px] items-center gap-8 px-5 py-10 md:grid-cols-2 md:gap-12 md:px-12 md:py-16 lg:py-20">
        <div className="min-w-0">
          <h1 className="text-3xl font-bold tracking-tight text-[#14181f] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
            Lắp mạng Viettel{" "}
            <span className="font-bold text-brand">tận nơi</span>
          </h1>

          <p className="mt-4 max-w-lg text-base leading-relaxed text-[#4b5563]">
            <span className="font-semibold text-[#14181f]">Internet</span>
            {" · "}
            <span className="font-semibold text-[#14181f]">Truyền hình</span>
            {" · "}
            <span className="font-semibold text-[#14181f]">Camera</span>
            {" - bảng giá rõ, nhận đăng ký toàn quốc, kiểm tra phủ sóng theo địa chỉ."}
            <br />
            Số tư vấn viên{" "}
            <span className="font-semibold text-brand">{contactInfo.phone}</span>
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
            <span className="font-bold text-brand">từ {fromPrice}/tháng</span>
          </p>

          <div className="mt-6 flex flex-wrap gap-3 max-md:flex-col">
            <Button
              nativeButton={false}
              render={<Link href={`tel:${tel}`} />}
              size="lg"
              className="bg-brand px-5 text-white hover:bg-brand-hover max-md:w-full"
            >
              <Phone className="size-4" aria-hidden />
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
              className="border-line bg-white px-5 text-[#14181f] hover:border-brand/40 hover:bg-brand-soft hover:text-brand max-md:w-full"
            >
              Chat Zalo
            </Button>
            <Button
              nativeButton={false}
              render={<Link href="/internet" />}
              size="lg"
              variant="outline"
              className="border-line bg-white px-5 text-[#14181f] hover:border-brand/40 hover:bg-brand-soft hover:text-brand max-md:w-full"
            >
              Xem bảng giá
            </Button>
          </div>
        </div>

        <div className="relative max-md:order-first">
          <div className="relative aspect-[700/427] overflow-hidden rounded-2xl bg-surface">
            {/* eslint-disable-next-line @next/next/no-img-element -- static responsive WebP for LCP */}
            <img
              src={HERO_SM}
              srcSet={HERO_SRCSET}
              sizes={HERO_SIZES}
              alt="Tốc độ vượt trội, trải nghiệm tối ưu - băng thông 300Mbps trở lên"
              width={384}
              height={234}
              decoding="async"
              fetchPriority="high"
              className="absolute inset-0 size-full object-contain object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
