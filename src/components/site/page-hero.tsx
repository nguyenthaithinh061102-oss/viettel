import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { BlurFade } from "@/components/landing/blur-fade";
import { cn } from "@/lib/utils";

type Crumb = { label: string; href?: string };

type PageHeroProps = {
  title: string;
  description?: string;
  crumbs?: Crumb[];
  imageSrc?: string;
  imageAlt?: string;
  /** cover = full-bleed lifestyle; split = copy left + bleed photo right */
  imageLayout?: "cover" | "split";
  /** Conversion price anchor, e.g. "Từ 195.000đ/tháng" */
  priceFrom?: string;
  benefits?: string[];
};

export function PageHero({
  title,
  description,
  crumbs,
  imageSrc,
  imageAlt = "",
  imageLayout = "cover",
  priceFrom,
  benefits,
}: PageHeroProps) {
  const split = Boolean(imageSrc) && imageLayout === "split";
  const cover = Boolean(imageSrc) && imageLayout === "cover";
  const hasImage = cover || split;

  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-[#ee0033]/10 text-[#1a1a1a]",
        hasImage
          ? "min-h-[280px] bg-[#fff7f8] sm:min-h-[340px]"
          : "bg-gradient-to-br from-[#fff7f8] via-white to-[#ffe9ef] py-14 sm:py-16"
      )}
    >
      {hasImage ? (
        <>
          <Image
            src={imageSrc!}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className={cn(
              "object-cover",
              split ? "object-[center_30%] sm:object-[75%_center]" : "object-[70%_center]"
            )}
          />
          {/* Soft left wash + light dark tint for copy contrast */}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-[#0b1220]/45 via-[#0b1220]/18 to-transparent sm:from-[#0b1220]/38 sm:via-[#0b1220]/12 sm:to-transparent"
          />
          <div
            aria-hidden
            className="absolute inset-y-0 left-0 w-[72%] bg-gradient-to-r from-[#fff7f8]/88 via-[#fff7f8]/45 to-transparent sm:w-[56%]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-[#0b1220]/20 via-transparent to-[#0b1220]/10"
          />
        </>
      ) : (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 right-0 size-72 rounded-full bg-[#ee0033]/10 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-28 left-10 size-64 rounded-full bg-[#ff8aa3]/20 blur-3xl"
          />
        </>
      )}

      <div
        className={cn(
          "relative mx-auto w-full max-w-6xl px-4 sm:px-6",
          hasImage
            ? "flex min-h-[280px] items-end py-10 sm:min-h-[340px] sm:py-12"
            : ""
        )}
      >
        <BlurFade>
          {crumbs && crumbs.length > 0 ? (
            <nav className="mb-4 flex flex-wrap items-center gap-1 text-xs text-[#8a8a8a]">
              {crumbs.map((crumb, index) => (
                <span
                  key={`${crumb.label}-${index}`}
                  className="flex items-center gap-1"
                >
                  {index > 0 ? <span>/</span> : null}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="transition hover:text-[#ee0033]"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="font-medium text-[#555]">{crumb.label}</span>
                  )}
                </span>
              ))}
            </nav>
          ) : null}

          {priceFrom ? (
            <p className="mb-2 text-sm font-bold tracking-wide text-[#ee0033] sm:text-base">
              {priceFrom}
            </p>
          ) : null}

          <h1 className="max-w-xl text-3xl font-bold tracking-tight text-[#111] sm:text-4xl">
            {title}
          </h1>

          {description ? (
            <p className="mt-3 max-w-lg text-base text-[#555] sm:text-lg">
              {description}
            </p>
          ) : null}

          {benefits && benefits.length > 0 ? (
            <ul className="mt-5 grid max-w-lg gap-2.5 sm:grid-cols-1">
              {benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2 text-sm text-[#333] sm:text-[15px]"
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#fff0f3]">
                    <Check
                      className="size-3.5 text-[#ee0033]"
                      strokeWidth={3}
                    />
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </BlurFade>
      </div>
    </section>
  );
}
