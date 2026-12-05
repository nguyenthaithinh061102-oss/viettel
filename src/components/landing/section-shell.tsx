import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionShellProps = {
  id?: string;
  tone?: "white" | "muted" | "ink";
  title?: string;
  description?: string;
  /** Optional controls next to the heading (e.g. “Xem tất cả”) */
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
};

const toneClass = {
  white: "bg-white",
  muted: "bg-surface",
  ink: "bg-ink text-white",
} as const;

export function SectionShell({
  id,
  tone = "white",
  title,
  description,
  actions,
  children,
  className,
  contentClassName,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={cn(
        "border-t border-line py-12 sm:py-16",
        toneClass[tone],
        className
      )}
    >
      <div
        className={cn(
          "mx-auto w-full max-w-[1264px] px-5 md:px-12",
          contentClassName
        )}
      >
        {title ? (
          <div
            className={cn(
              "mb-6 flex flex-col gap-4 sm:mb-8",
              actions
                ? "sm:flex-row sm:items-end sm:justify-between"
                : undefined
            )}
          >
            <div className="min-w-0 max-w-2xl">
              <h2
                className={cn(
                  "text-xl font-semibold tracking-tight sm:text-3xl",
                  tone === "ink" ? "text-white" : "text-ink"
                )}
              >
                {title}
              </h2>
              {description ? (
                <p
                  className={cn(
                    "mt-1.5 text-sm leading-relaxed sm:mt-2 sm:text-base",
                    tone === "ink" ? "text-white/80" : "text-body"
                  )}
                >
                  {description}
                </p>
              ) : null}
            </div>
            {actions ? (
              <div className="flex shrink-0 flex-wrap gap-2.5">{actions}</div>
            ) : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}
