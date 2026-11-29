import { Wifi } from "lucide-react";
import { cn } from "@/lib/utils";

type PackageSeriesBannerProps = {
  title: string;
  description?: string;
  className?: string;
};

export function PackageSeriesBanner({
  title,
  description,
  className,
}: PackageSeriesBannerProps) {
  return (
    <div className={cn("mb-6", className)}>
      <div className="inline-flex max-w-full items-stretch drop-shadow-[0_6px_14px_rgba(238,0,51,0.28)]">
        <div
          className="inline-flex min-h-12 max-w-full items-center gap-3 bg-[#ee0033] py-3 pl-5 pr-4 text-white"
          style={{
            borderTopLeftRadius: "9999px",
            borderBottomLeftRadius: "9999px",
            backgroundImage:
              "linear-gradient(180deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 42%, rgba(0,0,0,0.1) 100%)",
          }}
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/15">
            <Wifi className="size-5" strokeWidth={2.5} aria-hidden />
          </span>
          <h2 className="truncate text-sm font-extrabold uppercase tracking-[0.04em] sm:text-base md:text-lg">
            {title}
          </h2>
        </div>
        <svg
          aria-hidden
          className="h-auto w-7 shrink-0 sm:w-9"
          viewBox="0 0 36 48"
          preserveAspectRatio="none"
        >
          <path fill="#ee0033" d="M0 0h18L36 24 18 48H0z" />
          <path
            fill="rgba(255,255,255,0.18)"
            d="M0 0h18L36 24 18 0z"
            opacity="0.35"
          />
        </svg>
      </div>
      {description ? (
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  );
}
