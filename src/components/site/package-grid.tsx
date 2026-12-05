import { PackageCard } from "@/components/site/package-card";
import type { ServicePackage } from "@/lib/content";

type PackageGridProps = {
  items: ServicePackage[];
  detailHref?: (item: ServicePackage) => string;
};

export function PackageGrid({ items, detailHref }: PackageGridProps) {
  if (items.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">Chưa có gói cước trong nhóm này.</p>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3">
      {items.map((item) => (
        <PackageCard
          key={item.slug}
          item={item}
          detailHref={detailHref?.(item)}
        />
      ))}
    </div>
  );
}
