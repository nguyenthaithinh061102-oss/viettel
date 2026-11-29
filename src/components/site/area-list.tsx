import { AreaCard } from "@/components/site/area-card";
import type { Area } from "@/lib/content";

type AreaListProps = {
  items: Area[];
};

export function AreaList({ items }: AreaListProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((area) => (
        <AreaCard key={area.slug} area={area} />
      ))}
    </div>
  );
}
