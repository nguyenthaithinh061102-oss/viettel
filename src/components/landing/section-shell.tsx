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
  muted: "bg-[#fff7f8]",
  ink: "bg-gradient-to-br from-[#fff7f8] via-white to-[#ffe9ef] text-[#111]",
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
        "border-t border-[#ee0033]/10 py-10 sm:py-14",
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
                  : "bg-[#fff0f3] text-[#ee0033]"
              )}
            >
              {bandLabel ?? (band === "main" ? "Dịch vụ chính" : "Hỗ trợ")}
            </span>
            <span aria-hidden className="h-px flex-1 bg-[#ee0033]/15" />
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}
