import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/landing/blur-fade";
import { SectionShell } from "@/components/landing/section-shell";
import {
  getCategoryStartingPrice,
  homeServiceTiles,
} from "@/lib/content/landing";
import { seedImages } from "@/lib/content/promo-images";

export function ServiceChooser() {
  return (
    <SectionShell
      id="dich-vu"
      tone="white"
      title="Internet, Truyền hình & Camera"
      description="Lắp mới hoặc nâng cấp theo từng dịch vụ. Bảng giá rõ; khảo sát và báo giá trước khi thi công."
    >
      <div className="phone-h-scroll grid gap-4 md:grid-cols-3">
        {homeServiceTiles.map((service, index) => {
          const fromPrice = getCategoryStartingPrice(service.category);
          return (
            <BlurFade
              key={service.href}
              delay={0.07 * (index + 1)}
              eager={index === 0}
            >
              <Link
                href={service.href}
                className="service-tile group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition duration-300 hover:-translate-y-0.5 hover:border-brand/35 hover:shadow-[0_18px_40px_-24px_rgba(200,16,27,0.35)]"
              >
                <div className="service-tile-media relative aspect-[5/4] overflow-hidden bg-brand">
                  <Image
                    src={seedImages.serviceTileBg}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-bottom"
                    aria-hidden
                  />
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    loading="lazy"
                    className={
                      service.category === "internet"
                        ? "relative z-10 scale-[1.14] object-contain p-2 transition duration-500 group-hover:scale-[1.18] sm:p-3"
                        : "relative z-10 object-contain p-5 transition duration-500 group-hover:scale-[1.04] sm:p-7"
                    }
                  />
                </div>

                <div className="flex flex-1 flex-col border-t border-line px-4 py-4 sm:px-5 sm:py-5 max-md:px-3 max-md:py-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-ink sm:text-xl">
                      {service.label}
                    </h3>
                    <p className="shrink-0 text-xs font-semibold text-brand sm:text-sm">
                      Từ {fromPrice}
                    </p>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-body max-md:text-base">
                    {service.blurb}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm text-body max-md:text-base">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2">
                        <span
                          aria-hidden
                          className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand max-md:mt-2 max-md:text-xs">
                    Xem gói
                    <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </BlurFade>
          );
        })}
      </div>
    </SectionShell>
  );
}
