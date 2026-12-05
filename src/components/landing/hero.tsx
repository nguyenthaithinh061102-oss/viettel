import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { BlurFade } from "@/components/landing/blur-fade";
import { Button } from "@/components/ui/button";
import { contactInfo } from "@/lib/content";
import {
  getCategoryStartingPrice,
  trustPoints,
} from "@/lib/content/landing";
import { seedImages } from "@/lib/content/promo-images";

export function Hero() {
  const tel = contactInfo.phone.replace(/\s/g, "");
  const fromPrice = getCategoryStartingPrice("internet");

  return (
    <section className="border-b border-line bg-white">
      <div className="mx-auto grid w-full max-w-[1264px] items-center gap-8 px-5 py-10 md:grid-cols-2 md:gap-12 md:px-12 md:py-16 lg:py-20">
        <div className="min-w-0">
          <BlurFade delay={0.05}>
            <p className="text-sm font-semibold tracking-wide text-brand">
              Internet từ {fromPrice}/tháng
            </p>
          </BlurFade>

          <BlurFade delay={0.1}>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              Lắp mạng Viettel{" "}
              <span className="text-brand">tận nơi</span>
            </h1>
          </BlurFade>

          <BlurFade delay={0.16}>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-body sm:text-base">
              Internet · Truyền hình · Camera - bảng giá rõ, nhận đăng ký toàn
              quốc, kiểm tra phủ sóng theo địa chỉ. Số tư vấn viên{" "}
              {contactInfo.phone}.
            </p>
            <p className="mt-3 max-w-lg text-sm font-medium text-ink/80 sm:text-[15px]">
              {trustPoints.map((point, index) => (
                <span key={point.title}>
                  {index > 0 ? (
                    <span className="mx-1.5 text-brand/50" aria-hidden>
                      ·
                    </span>
                  ) : null}
                  {point.title}
                </span>
              ))}
            </p>
          </BlurFade>

          <BlurFade delay={0.22}>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                nativeButton={false}
                render={<Link href={`tel:${tel}`} />}
                size="lg"
                className="bg-brand px-5 text-white hover:bg-brand-hover"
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
                className="border-line bg-white px-5 text-ink hover:border-brand/40 hover:bg-brand-soft hover:text-brand"
              >
                Chat Zalo
              </Button>
              <Button
                nativeButton={false}
                render={<Link href="/internet" />}
                size="lg"
                variant="outline"
                className="border-line bg-white px-5 text-ink hover:border-brand/40 hover:bg-brand-soft hover:text-brand"
              >
                Xem bảng giá
              </Button>
            </div>
          </BlurFade>
        </div>

        <BlurFade delay={0.12} className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface">
            <Image
              src={seedImages.homeInternet}
              alt="Internet Fiber Viettel lắp đặt tại nhà"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
