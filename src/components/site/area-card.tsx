import Link from "next/link";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Area } from "@/lib/content";

type AreaCardProps = {
  area: Area;
};

export function AreaCard({ area }: AreaCardProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <div className="mb-1 flex items-center gap-2 text-[#ee0033]">
          <MapPin className="size-4" />
          <span className="text-xs font-medium uppercase tracking-wide">
            {area.district}
          </span>
        </div>
        <CardTitle>{area.name}</CardTitle>
        <CardDescription className="line-clamp-3">{area.intro}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-muted-foreground">
          Phường/xã: {area.wards.slice(0, 3).join(", ")}
          {area.wards.length > 3 ? "…" : ""}
        </p>
      </CardContent>
      <CardFooter>
        <Button
          nativeButton={false}
          render={<Link href={`/khu-vuc/${area.slug}`} />}
          variant="outline"
          className="w-full"
        >
          Xem khu vực
        </Button>
      </CardFooter>
    </Card>
  );
}
