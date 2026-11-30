"use client";

import { useInstallPromos } from "@/components/site/package-edits-provider";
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

export function InstallPromoGrid({
  line = "wifi6",
  items,
  className,
}: InstallPromoGridProps) {
  const saved = useInstallPromos(line);
  const promos = items ?? saved ?? getInstallPromosByLine(line);

  return (
    <div
      className={cn(
        "grid gap-3 sm:grid-cols-2 lg:grid-cols-5",
        className
      )}
    >
      {promos.map((promo) => (
        <div
          key={promo.id}
          className="rounded-xl border bg-background px-4 py-4 text-sm shadow-sm"
        >
          <p className="font-semibold text-[#ee0033]">{promo.title}</p>
          <p className="mt-1 text-muted-foreground">{promo.description}</p>
        </div>
      ))}
    </div>
  );
}
