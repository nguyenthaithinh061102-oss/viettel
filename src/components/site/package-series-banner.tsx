import { cn } from "@/lib/utils";
import type { InstallPromoLine } from "@/lib/content";

type PackageSeriesBannerProps = {
  title: string;
  description?: string;
  promoLine?: InstallPromoLine;
  className?: string;
};

export function PackageSeriesBanner({
  title,
  description,
  className,
}: PackageSeriesBannerProps) {
  return (
    <div className={cn("mb-6 sm:mb-8", className)}>
      <h2 className="flex items-start gap-3 text-xl font-bold tracking-tight text-[#0b1220] sm:text-2xl">
        <span
          aria-hidden
          className="mt-1.5 h-6 w-1 shrink-0 rounded-full bg-[#ee0033] sm:mt-2 sm:h-7"
        />
        <span>{title}</span>
      </h2>
      {description ? (
        <p className="mt-2 max-w-3xl pl-4 text-sm leading-relaxed text-[#0b1220]/55 sm:pl-[1.15rem] sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
