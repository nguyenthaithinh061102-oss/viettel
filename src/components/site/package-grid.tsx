import { PackageCard } from "@/components/site/package-card";
import type { ServicePackage } from "@/lib/content";

type PackageGridProps = {
  items: ServicePackage[];
};

export function PackageGrid({ items }: PackageGridProps) {
  if (items.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">Chưa có gói cước trong nhóm này.</p>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <PackageCard key={item.slug} item={item} />
      ))}
    </div>
  );
}
