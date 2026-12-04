"use client";

import { useInstallPromos } from "@/components/site/package-edits-provider";
import type { InstallPromo, InstallPromoLine } from "@/lib/content";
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
  const promos = items ?? saved ?? [];
  if (promos.length === 0) return null;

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
          id={`uu-dai-item-${promo.id}`}
          className="scroll-mt-24 rounded-xl border bg-background px-4 py-4 text-sm shadow-sm target:ring-2 target:ring-[#ee0033]"
        >
          {promo.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={promo.imageUrl}
              alt=""
              className="mb-3 aspect-[16/10] w-full rounded-lg object-cover"
            />
          ) : null}
          <p className="font-semibold text-[#ee0033]">{promo.title}</p>
          <p className="mt-1 text-muted-foreground">{promo.description}</p>
        </div>
      ))}
    </div>
  );
}
