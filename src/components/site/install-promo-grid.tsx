"use client";

import { useInstallPromos } from "@/components/site/package-edits-provider";
import type { InstallPromo, InstallPromoLine } from "@/lib/content";
import { sanitizePostHtml } from "@/lib/post-body";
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
    <div className={cn("grid gap-6 lg:grid-cols-2", className)}>
      {promos.map((promo) => (
        <article
          key={promo.id}
          id={`uu-dai-item-${promo.id}`}
          className="scroll-mt-24 overflow-hidden rounded-xl border bg-background shadow-sm target:ring-2 target:ring-[#ee0033]"
        >
          {promo.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={promo.imageUrl}
              alt=""
              className="aspect-[1200/675] w-full object-cover"
            />
          ) : null}
          <div className="space-y-2 px-5 py-4 text-sm">
            <h3 className="text-lg font-semibold text-[#ee0033]">{promo.title}</h3>
            {promo.description ? (
              <p className="text-muted-foreground">{promo.description}</p>
            ) : null}
            {promo.content ? (
              <div
                className="leading-7 text-foreground [&_h2]:mt-4 [&_h2]:text-xl [&_h2]:font-semibold [&_img]:my-3 [&_img]:max-w-full [&_li]:ml-5 [&_ol]:list-decimal [&_p]:mb-3 [&_ul]:list-disc"
                dangerouslySetInnerHTML={{ __html: sanitizePostHtml(promo.content) }}
              />
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}
