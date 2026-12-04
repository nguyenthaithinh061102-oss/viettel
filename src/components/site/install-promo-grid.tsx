import { Check } from "lucide-react";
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
  const promos = items ?? getInstallPromosByLine(line);

  return (
    <div
      className={cn(
        "rounded-2xl border border-[#0b1220]/8 bg-[#f8f9fb] p-3 sm:p-4",
        className
      )}
    >
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {promos.map((promo) => (
          <div
            key={promo.id}
            className="flex gap-2.5 rounded-xl bg-white px-3 py-2.5 ring-1 ring-[#0b1220]/6"
          >
            <Check
              className="mt-0.5 size-3.5 shrink-0 text-[#ee0033]"
              strokeWidth={3}
            />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#0b1220]">
                {promo.title}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                {promo.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
