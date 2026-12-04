import Image from "next/image";
import Link from "next/link";
import { BlurFade } from "@/components/landing/blur-fade";
import { cn } from "@/lib/utils";

type Crumb = { label: string; href?: string };

type PageHeroProps = {
  title: string;
  description?: string;
  crumbs?: Crumb[];
  imageSrc?: string;
  imageAlt?: string;
};

export function PageHero({
  title,
  description,
  crumbs,
  imageSrc,
  imageAlt = "",
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-white/10 bg-[#0b1220] text-white",
        imageSrc ? "min-h-[220px] sm:min-h-[280px]" : "py-14 sm:py-16"
      )}
    >
      {imageSrc ? (
        <>
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-[#0b1220] via-[#0b1220]/88 to-[#0b1220]/45"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-[#0b1220]/80 via-transparent to-[#0b1220]/35"
          />
        </>
      ) : null}

      <div
        className={cn(
          "relative mx-auto w-full max-w-6xl px-4 sm:px-6",
          imageSrc ? "flex min-h-[220px] items-end py-10 sm:min-h-[280px] sm:py-12" : ""
        )}
      >
        <BlurFade>
          {crumbs && crumbs.length > 0 ? (
            <nav className="mb-4 flex flex-wrap items-center gap-1 text-xs text-white/50">
              {crumbs.map((crumb, index) => (
                <span
                  key={`${crumb.label}-${index}`}
                  className="flex items-center gap-1"
                >
                  {index > 0 ? <span>/</span> : null}
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-white">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-white/80">{crumb.label}</span>
                  )}
                </span>
              ))}
            </nav>
          ) : null}
          <h1 className="max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-3 max-w-2xl text-base text-white/75 sm:text-lg">
              {description}
            </p>
          ) : null}
        </BlurFade>
      </div>
    </section>
  );
}
