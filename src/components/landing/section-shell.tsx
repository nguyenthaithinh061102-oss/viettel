import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionShellProps = {
  id?: string;
  tone?: "white" | "muted" | "ink";
  band?: "main" | "support";
  bandLabel?: string;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
};

const toneClass = {
  white: "bg-white",
  muted: "bg-[#eef0f3]",
  ink: "bg-[#0b1220] text-white",
} as const;

export function SectionShell({
  id,
  tone = "white",
  band,
  bandLabel,
  children,
  className,
  contentClassName,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={cn(
        "border-t border-[#0b1220]/8 py-10 sm:py-14",
        toneClass[tone],
        className
      )}
    >
      <div
        className={cn(
          "mx-auto w-full max-w-6xl px-4 sm:px-6",
          contentClassName
        )}
      >
        {band ? (
          <div className="mb-5 flex items-center gap-3 sm:mb-6">
            <span
              className={cn(
                "inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide uppercase",
                band === "main"
                  ? "bg-[#ee0033] text-white"
                  : tone === "ink"
                    ? "bg-white/15 text-white"
                    : "bg-[#0b1220] text-white"
              )}
            >
              {bandLabel ?? (band === "main" ? "Dịch vụ chính" : "Hỗ trợ")}
            </span>
            <span
              aria-hidden
              className={cn(
                "h-px flex-1",
                tone === "ink" ? "bg-white/15" : "bg-[#0b1220]/10"
              )}
            />
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}
