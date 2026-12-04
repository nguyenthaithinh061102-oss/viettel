import { Building2, Router, Wifi } from "lucide-react";
import { cn } from "@/lib/utils";
import type { InstallPromoLine } from "@/lib/content";

type PackageSeriesBannerProps = {
  title: string;
  description?: string;
  promoLine?: InstallPromoLine;
  className?: string;
};

function SeriesIcon({ promoLine }: { promoLine?: InstallPromoLine }) {
  if (promoLine === "business") return <Building2 className="size-5" />;
  if (promoLine === "wifi7") return <Router className="size-5" />;
  return <Wifi className="size-5" />;
}

export function PackageSeriesBanner({
  title,
  description,
  promoLine,
  className,
}: PackageSeriesBannerProps) {
  return (
    <div
      className={cn(
        "mb-5 overflow-hidden rounded-2xl border border-[#0b1220]/10 bg-[#0b1220] text-white sm:mb-6",
        className
      )}
    >
      <div className="flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-5">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#ee0033] text-white">
              <SeriesIcon promoLine={promoLine} />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-medium tracking-wide text-white/45 uppercase">
                Dòng Internet
              </p>
              <h2 className="truncate text-lg font-semibold tracking-tight sm:text-xl">
                {title}
              </h2>
            </div>
          </div>
          {description ? (
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/65">
              {description}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
