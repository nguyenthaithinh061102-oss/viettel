"use client";

import { useEffect } from "react";
import { Check } from "lucide-react";
import {
  useInstallPromos,
  usePackageEditsReady,
} from "@/components/site/package-edits-provider";
import {
  getInstallPromosByLine,
  type InstallPromo,
  type InstallPromoLine,
} from "@/lib/content";
import { cn } from "@/lib/utils";

type InstallPromoGridProps = {
  line?: InstallPromoLine;
  items?: InstallPromo[];
  className?: string;
};

export function isPromoArticle(promo: InstallPromo) {
  return Boolean(promo.imageUrl?.trim() || promo.content?.trim());
}

export function InstallPromoGrid({
  line = "wifi6",
  items,
  className,
}: InstallPromoGridProps) {
  const ready = usePackageEditsReady();
  const saved = useInstallPromos(line);
  const source =
    items ?? (saved?.length ? saved : ready ? getInstallPromosByLine(line) : []);
  const promos = source.filter((promo) => !isPromoArticle(promo));

  const promoKey = promos.map((promo) => promo.id).join("|");

  useEffect(() => {
    if (!promoKey) return;
    const id = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    if (!id.startsWith("uu-dai-item-")) return;
    document.getElementById(id)?.scrollIntoView({ block: "start" });
  }, [promoKey]);

  if (promos.length === 0) return null;

  return (
    <div
      className={cn(
        "rounded-[24px] border border-[#ee0033]/15 bg-gradient-to-br from-[#fff7f8] via-white to-[#ffe9ef] p-3 sm:p-4",
        className
      )}
    >
      <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
        {promos.map((promo) => (
          <div
            key={promo.id}
            id={`uu-dai-item-${promo.id}`}
            className="flex scroll-mt-24 gap-2.5 rounded-2xl border border-[#ee0033]/10 bg-white px-3.5 py-3 shadow-[0_8px_20px_-16px_rgba(238,0,51,0.35)] target:ring-2 target:ring-[#ee0033]"
          >
            <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#fff0f3]">
              <Check className="size-3.5 text-[#ee0033]" strokeWidth={3} />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#111]">{promo.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#666]">
                {promo.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
