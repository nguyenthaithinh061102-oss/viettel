"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, Wifi } from "lucide-react";
import { BlurFade } from "@/components/landing/blur-fade";
import { cn } from "@/lib/utils";

type Crumb = { label: string; href?: string };

export type PageHeroPackageOption = {
  key: string;
  label: string;
  href: string;
};

type PageHeroProps = {
  title: string;
  description?: string;
  crumbs?: Crumb[];
  imageSrc?: string;
  imageAlt?: string;
  /**
   * cover = full-bleed lifestyle
   * split = copy left + photo right + white wash
   * illustration = white bg, copy left + contain art right (official FTTH style)
   * brand = Viettel red banner + curved bottom
   */
  imageLayout?: "cover" | "split" | "illustration" | "brand";
  /** Conversion price anchor, e.g. "Từ 195.000đ/tháng" */
  priceFrom?: string;
  /** Leading words of the illustration heading, rendered in black. */
  titlePrefix?: string;
  /** Illustration heading color. Default red. */
  titleTone?: "red" | "black";
  benefits?: string[];
  /** Package group chips (Internet). */
  packageOptions?: PageHeroPackageOption[];
  packagePickerLabel?: string;
  secondaryCta?: { label: string; href: string };
  /** Floating card on split hero image (desktop). */
  imageBadge?: { title: string; subtitle: string };
};

function splitPriceFrom(priceFrom: string): {
  prefix: string;
  amount: string;
  unit: string;
} {
  const cleaned = priceFrom.trim();
  const match = cleaned.match(/^(Từ\s+)?(.+?)(\/tháng)?$/i);
  if (!match) return { prefix: "Từ", amount: cleaned, unit: "/tháng" };
  return {
    prefix: match[1]?.trim() || "Từ",
    amount: match[2].replace(/\/tháng$/i, "").trim(),
    unit: match[3] || "/tháng",
  };
}

function Crumbs({
  crumbs,
  tone,
}: {
  crumbs: Crumb[];
  tone: "light" | "dark";
}) {
  return (
    <nav
      className={cn(
        "mb-4 flex flex-wrap items-center gap-1 text-xs",
        tone === "light" ? "text-white/80" : "text-[#5f5f66]"
      )}
    >
      {crumbs.map((crumb, index) => (
        <span
          key={`${crumb.label}-${index}`}
          className="flex items-center gap-1"
        >
          {index > 0 ? (
            <span aria-hidden>{tone === "light" ? ">" : "/"}</span>
          ) : null}
          {crumb.href ? (
            <Link
              href={crumb.href}
              className={cn(
                "transition",
                tone === "light" ? "hover:text-white" : "hover:text-brand"
              )}
            >
              {crumb.label}
            </Link>
          ) : (
            <span
              className={cn(
                "font-medium",
                tone === "light" ? "text-white" : "text-[#1c1c1e]"
              )}
            >
              {crumb.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function PageHero({
  title,
  description,
  crumbs,
  imageSrc,
  imageAlt = "",
  imageLayout = "cover",
  priceFrom,
  titlePrefix,
  titleTone = "red",
  benefits,
  packageOptions,
  packagePickerLabel = "Chọn nhóm gói",
  secondaryCta,
  imageBadge,
}: PageHeroProps) {
  const brand = imageLayout === "brand";
  const illustration = Boolean(imageSrc) && imageLayout === "illustration";
  const split = Boolean(imageSrc) && imageLayout === "split";
  const cover = Boolean(imageSrc) && imageLayout === "cover";
  const hasImage = cover || split || illustration;
  const hasPackages = Boolean(packageOptions && packageOptions.length > 0);
  const conversionLayout = split || illustration;

  const [selectedKey, setSelectedKey] = useState(
    () => packageOptions?.[0]?.key ?? ""
  );
  const selected =
    packageOptions?.find((item) => item.key === selectedKey) ??
    packageOptions?.[0];

  const priceParts = priceFrom ? splitPriceFrom(priceFrom) : null;

  function selectPackage(option: PageHeroPackageOption) {
    setSelectedKey(option.key);
    const targetId = option.key.replace(/^#/, "");
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  if (brand) {
    return (
      <section className="overflow-hidden bg-white text-[#1c1c1e]">
        <div className="relative overflow-hidden bg-[linear-gradient(180deg,#ee0033_0%,#c8101e_55%,#b00e1a_100%)] text-white">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.18] [background-image:radial-gradient(circle_at_20%_30%,rgba(0,0,0,0.25)_0_1px,transparent_1.5px),radial-gradient(ellipse_80%_60%_at_50%_40%,transparent_35%,rgba(0,0,0,0.12)_70%)] [background-size:48px_48px,100%_100%]"
          />
          <div className="relative z-[1] mx-auto w-full max-w-6xl px-4 pt-8 pb-16 text-center sm:px-6 sm:pt-10 sm:pb-20">
            {crumbs && crumbs.length > 0 ? (
              <div className="flex justify-start sm:justify-center">
                <Crumbs crumbs={crumbs} tone="light" />
              </div>
            ) : null}
            <h1 className="mx-auto max-w-4xl text-[clamp(28px,4.5vw,44px)] font-extrabold tracking-wide text-white uppercase leading-[1.2]">
              {title}
            </h1>
          </div>
          <svg
            className="absolute right-0 bottom-[-1px] left-0 block h-12 w-full sm:h-16"
            viewBox="0 0 1440 64"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path
              d="M0,0 L1440,0 L1440,20 C1080,64 360,64 0,20 Z"
              fill="#ffffff"
            />
          </svg>
        </div>
      </section>
    );
  }

  if (illustration) {
    return (
      <section className="relative overflow-hidden border-b border-line bg-white text-[#1c1c1e]">
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 px-4 py-10 max-md:grid-cols-[minmax(0,1fr)_minmax(7.25rem,42%)] max-md:items-center max-md:gap-x-3 max-md:gap-y-4 max-md:py-6 sm:px-6 sm:py-12 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:gap-10 md:py-14 lg:gap-12">
          <div className="max-md:contents">
          <BlurFade
            eager
            className="relative z-[1] min-w-0 max-w-xl max-md:col-start-1 max-md:row-start-1 md:max-w-none"
          >
            {crumbs && crumbs.length > 0 ? (
              <Crumbs crumbs={crumbs} tone="dark" />
            ) : null}

            <h1
              className={cn(
                "text-[clamp(32px,4.6vw,52px)] font-extrabold leading-[1.12] tracking-tight max-md:text-[1.35rem] max-md:leading-[1.25]",
                titleTone === "black" ? "text-[#1c1c1e]" : "text-[#ee0033]"
              )}
            >
              {titlePrefix ? (
                <span className="text-[#1c1c1e]">{titlePrefix} </span>
              ) : null}
              {title}
            </h1>

            {description ? (
              <p className="mt-3 max-w-[38ch] text-base font-medium text-[#5f5f66] max-md:mt-2 max-md:text-sm">
                {description}
              </p>
            ) : null}

            {priceParts ? (
              <p className="mt-5 flex flex-wrap items-baseline gap-1.5 max-md:mt-2">
                <span className="text-sm font-semibold text-[#5f5f66] max-md:text-base max-md:font-bold max-md:text-[#ee0033]">
                  {priceParts.prefix}
                </span>
                <span className="text-[40px] leading-none font-extrabold tracking-tight text-[#ee0033] max-md:text-base max-md:font-bold">
                  {priceParts.amount}
                </span>
                <span className="text-sm font-semibold text-[#5f5f66] max-md:text-base max-md:font-bold max-md:text-[#ee0033]">
                  {priceParts.unit}
                </span>
              </p>
            ) : null}
          </BlurFade>

          <BlurFade className="relative z-[1] min-w-0 max-w-xl max-md:col-span-2 max-md:row-start-2 md:max-w-none">
            {benefits && benefits.length > 0 ? (
              <ul className="mt-5 grid max-w-lg gap-2.5">
                {benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-sm font-medium text-[#1c1c1e] sm:text-[15px]"
                  >
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#fff1f2]">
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

            {hasPackages ? (
              <div className="mt-6">
                <p className="mb-2.5 text-[13px] font-semibold text-[#5f5f66]">
                  {packagePickerLabel}
                </p>
                <div
                  className="flex flex-wrap gap-2"
                  role="group"
                  aria-label={packagePickerLabel}
                >
                  {packageOptions!.map((option) => {
                    const pressed = option.key === selected?.key;
                    return (
                      <button
                        key={option.key}
                        type="button"
                        aria-pressed={pressed}
                        onClick={() => selectPackage(option)}
                        className={cn(
                          "min-h-10 touch-manipulation rounded-full border px-3.5 text-sm font-bold transition max-md:min-h-9 max-md:px-2.5 max-md:text-[13px]",
                          pressed
                            ? "border-[#ee0033] bg-[#ee0033] text-white shadow-[0_8px_20px_-10px_rgba(238,0,51,0.45)]"
                            : "border-[#e3dede] bg-white text-[#1c1c1e] hover:border-[#ee0033]/40 hover:text-[#ee0033]"
                        )}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {hasPackages || secondaryCta ? (
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                {hasPackages && selected ? (
                  <Link
                    href={selected.href}
                    className="inline-flex h-[52px] min-h-11 touch-manipulation items-center justify-center gap-1.5 rounded-[14px] bg-[linear-gradient(180deg,#ee2a3a_0%,#ee0033_48%,#c8101e_100%)] px-5 text-[15px] font-extrabold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_14px_28px_-12px_rgba(238,0,51,0.45)] transition hover:brightness-[1.03]"
                  >
                    Đăng ký gói {selected.label}
                    <ArrowRight className="size-4" />
                  </Link>
                ) : null}
                {secondaryCta ? (
                  <Link
                    href={secondaryCta.href}
                    className="inline-flex h-[52px] min-h-11 touch-manipulation items-center justify-center rounded-[14px] border border-[#e3dede] bg-white px-5 text-[15px] font-bold text-[#1c1c1e] transition hover:border-[#ee0033]/45 hover:bg-[#fff1f2] hover:text-[#ee0033]"
                  >
                    {secondaryCta.label}
                  </Link>
                ) : null}
              </div>
            ) : null}

            {hasPackages ? (
              <p className="mt-3.5 max-w-[42ch] text-[13px] text-[#5f5f66]">
                Nhân viên sẽ gọi khảo sát và báo giá thiết bị, phí lắp đặt trước
                khi ký.
              </p>
            ) : null}
          </BlurFade>
          </div>

          <div className="relative mx-auto flex w-full max-w-md items-center justify-center max-md:col-start-2 max-md:row-start-1 max-md:mx-0 max-md:max-w-none max-md:justify-end md:max-w-none md:justify-end">
            <div
              aria-hidden
              className="pointer-events-none absolute top-1/2 right-[8%] size-[78%] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,180,190,0.55)_0%,rgba(255,228,232,0.35)_42%,transparent_72%)] blur-2xl max-md:hidden"
            />
            <div className="relative aspect-[5/4] w-full max-w-[520px] max-md:aspect-square max-md:max-w-[11rem]">
              <Image
                src={imageSrc!}
                alt={imageAlt}
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 767px) 42vw, 520px"
                className="object-contain object-center"
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-line text-[#1c1c1e]",
        split
          ? "bg-white"
          : hasImage
            ? "min-h-[280px] bg-[#fff7f8] sm:min-h-[340px]"
            : "bg-gradient-to-br from-[#fff7f8] via-white to-[#ffe9ef] py-14 sm:py-16"
      )}
    >
      {split ? (
        <>
          <div className="relative h-[300px] w-full overflow-hidden md:absolute md:inset-0 md:h-auto">
            <Image
              src={imageSrc!}
              alt={imageAlt}
              fill
              preload
              fetchPriority="high"
              sizes="100vw"
              className="object-cover object-[70%_center]"
            />
            {imageBadge ? (
              <div className="absolute right-4 bottom-4 z-[2] hidden max-w-[220px] rounded-2xl border border-white/70 bg-white/95 px-3.5 py-3 shadow-[0_12px_28px_-14px_rgba(28,28,30,0.45)] backdrop-blur-sm md:flex md:items-start md:gap-2.5 lg:right-8 lg:bottom-8">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-[#fff1f2] text-[#c8101e]">
                  <Wifi className="size-4" strokeWidth={2.4} aria-hidden />
                </span>
                <p className="text-sm leading-snug text-[#1c1c1e]">
                  <span className="font-extrabold">{imageBadge.title}</span>
                  <span className="mt-0.5 block text-xs font-medium text-[#5f5f66]">
                    {imageBadge.subtitle}
                  </span>
                </p>
              </div>
            ) : null}
          </div>
          <div className="page-hero-split-wash" aria-hidden />
        </>
      ) : hasImage ? (
        <>
          <Image
            src={imageSrc!}
            alt={imageAlt}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-[70%_center]"
          />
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
            className="pointer-events-none absolute -top-24 right-0 size-72 rounded-full bg-brand/10 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-28 left-10 size-64 rounded-full bg-brand/10 blur-3xl"
          />
        </>
      )}

      <div
        className={cn(
          "relative z-[2] mx-auto w-full max-w-6xl px-4 sm:px-6",
          split
            ? "py-8 md:flex md:min-h-[580px] md:items-center md:py-12"
            : hasImage
              ? "flex min-h-[280px] items-end py-10 sm:min-h-[340px] sm:py-12"
              : ""
        )}
      >
        <BlurFade
          eager
          className={cn(conversionLayout && "max-w-xl md:max-w-[36rem]")}
        >
          {crumbs && crumbs.length > 0 ? (
            <Crumbs crumbs={crumbs} tone="dark" />
          ) : null}

          <h1
            className={cn(
              "font-extrabold tracking-tight text-[#1c1c1e]",
              conversionLayout
                ? "text-[clamp(34px,5vw,56px)] leading-[1.12]"
                : "max-w-xl text-3xl sm:text-4xl"
            )}
          >
            {title}
          </h1>

          {description ? (
            <p
              className={cn(
                "mt-3 text-[#5f5f66]",
                conversionLayout
                  ? "max-w-[34ch] text-base font-medium"
                  : "max-w-lg text-base sm:text-lg"
              )}
            >
              {description}
            </p>
          ) : null}

          {priceParts ? (
            <p className="mt-4 flex flex-wrap items-baseline gap-1.5">
              <span className="text-sm font-semibold text-[#5f5f66]">
                {priceParts.prefix}
              </span>
              <span
                className={cn(
                  "font-extrabold tracking-tight text-[#c8101e]",
                  conversionLayout
                    ? "text-[36px] leading-none"
                    : "text-sm sm:text-base"
                )}
              >
                {priceParts.amount}
              </span>
              <span className="text-sm font-semibold text-[#5f5f66]">
                {priceParts.unit}
              </span>
            </p>
          ) : null}

          {benefits && benefits.length > 0 ? (
            <ul className="mt-5 grid max-w-lg gap-2.5">
              {benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#1c1c1e] sm:text-[15px]"
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#fff1f2]">
                    <Check
                      className="size-3.5 text-[#c8101e]"
                      strokeWidth={3}
                    />
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          ) : null}

          {hasPackages ? (
            <div className="mt-6">
              <p className="mb-2.5 text-[13px] font-semibold text-[#5f5f66]">
                {packagePickerLabel}
              </p>
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label={packagePickerLabel}
              >
                {packageOptions!.map((option) => {
                  const pressed = option.key === selected?.key;
                  return (
                    <button
                      key={option.key}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => selectPackage(option)}
                      className={cn(
                        "min-h-10 touch-manipulation rounded-full border px-3.5 text-sm font-bold transition",
                        pressed
                          ? "border-[#c8101e] bg-[#c8101e] text-white shadow-[0_8px_20px_-10px_rgba(200,16,30,0.55)]"
                          : "border-[#e3dede] bg-white text-[#1c1c1e] hover:border-[#c8101e]/40 hover:text-[#c8101e]"
                      )}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          {hasPackages || secondaryCta ? (
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {hasPackages && selected ? (
                <Link
                  href={selected.href}
                  className="inline-flex h-[52px] min-h-11 touch-manipulation items-center justify-center gap-1.5 rounded-[14px] bg-[linear-gradient(180deg,#ee2a3a_0%,#ee0033_48%,#c8101e_100%)] px-5 text-[15px] font-extrabold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_14px_28px_-12px_rgba(238,0,51,0.45)] transition hover:brightness-[1.03]"
                >
                  Đăng ký gói {selected.label}
                  <ArrowRight className="size-4" />
                </Link>
              ) : null}
              {secondaryCta ? (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex h-[52px] min-h-11 touch-manipulation items-center justify-center rounded-[14px] border border-[#e3dede] bg-white px-5 text-[15px] font-bold text-[#1c1c1e] transition hover:border-[#ee0033]/45 hover:bg-[#fff1f2] hover:text-[#ee0033]"
                >
                  {secondaryCta.label}
                </Link>
              ) : null}
            </div>
          ) : null}

          {hasPackages ? (
            <p className="mt-3.5 max-w-[42ch] text-[13px] text-[#5f5f66]">
              Nhân viên sẽ gọi khảo sát và báo giá thiết bị, phí lắp đặt trước
              khi ký.
            </p>
          ) : null}
        </BlurFade>
      </div>
    </section>
  );
}
