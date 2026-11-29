import Link from "next/link";
import { BlurFade } from "@/components/landing/blur-fade";

type Crumb = { label: string; href?: string };

type PageHeroProps = {
  title: string;
  description?: string;
  crumbs?: Crumb[];
};

export function PageHero({ title, description, crumbs }: PageHeroProps) {
  return (
    <section className="border-b border-white/10 bg-[#0b1220] py-14 text-white sm:py-16">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <BlurFade>
          {crumbs && crumbs.length > 0 ? (
            <nav className="mb-4 flex flex-wrap items-center gap-1 text-xs text-white/50">
              {crumbs.map((crumb, index) => (
                <span key={`${crumb.label}-${index}`} className="flex items-center gap-1">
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
            <p className="mt-3 max-w-2xl text-base text-white/65 sm:text-lg">
              {description}
            </p>
          ) : null}
        </BlurFade>
      </div>
    </section>
  );
}
