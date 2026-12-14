import Link from "next/link";

type Crumb = { label: string; href?: string };

type SimplePageHeroProps = {
  title: string;
  description?: string;
  crumbs?: Crumb[];
};

/** Server Component — text-only hero without framer-motion / client JS. */
export function SimplePageHero({
  title,
  description,
  crumbs,
}: SimplePageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-0 size-72 rounded-full bg-brand/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-28 left-10 size-64 rounded-full bg-brand/10 blur-3xl"
      />
      <div className="relative z-[1] mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        {crumbs && crumbs.length > 0 ? (
          <nav className="mb-4 flex flex-wrap items-center gap-1 text-xs text-body">
            {crumbs.map((crumb, index) => (
              <span
                key={`${crumb.label}-${index}`}
                className="flex items-center gap-1"
              >
                {index > 0 ? <span aria-hidden>/</span> : null}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="transition hover:text-brand"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-medium text-[#1c1c1e]">
                    {crumb.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        ) : null}
        <h1 className="max-w-xl text-3xl font-extrabold tracking-tight text-[#1c1c1e] sm:text-4xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-3 max-w-lg text-base text-body sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
}
