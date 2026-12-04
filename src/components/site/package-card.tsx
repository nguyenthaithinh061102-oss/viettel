"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { usePackageEdit } from "@/components/site/package-edits-provider";
import {
  getPackageDisplayName,
  getPackagePromoLine,
  type ServicePackage,
} from "@/lib/content";
import { formatPublicPrice } from "@/lib/money";
import { applyPackageEdit } from "@/lib/package-edits";

const categoryLabel = {
  internet: "Internet",
  "truyen-hinh": "Truyền hình",
  camera: "Camera",
} as const;

type PackageCardProps = {
  item: ServicePackage;
};

function lineBadge(item: ServicePackage): string {
  const line = getPackagePromoLine(item);
  if (line === "wifi6") return "Nhà ở · Wi-Fi 6";
  if (line === "wifi7") return "Nhà ở · Wi-Fi 7";
  if (line === "business") return "Doanh nghiệp";
  if (line === "camera") return "Combo camera";
  if (line === "tv") return "Truyền hình";
  return categoryLabel[item.category];
}

function decisionBullets(item: ServicePackage): string[] {
  const pricing = item.internetPricing;
  const bullets: string[] = [
    item.category === "internet" ? `Tốc độ: ${item.headline}` : item.headline,
  ];

  if (pricing?.equipment) {
    bullets.push(`Thiết bị: ${pricing.equipment}`);
  } else if (item.features[0]) {
    bullets.push(item.features[0]);
  }

  if (item.priceNote) {
    bullets.push(item.priceNote);
  } else if (pricing?.areaZone) {
    bullets.push(`Địa bàn: ${pricing.areaZone}`);
  } else if (pricing?.internationalBandwidth && pricing.domesticBandwidth) {
    bullets.push(`Quốc tế: ${pricing.internationalBandwidth}`);
  } else if (pricing?.ipType && !pricing.deviceCount) {
    bullets.push(pricing.ipType);
  } else if (item.installFee) {
    bullets.push(item.installFee);
  }

  return bullets.filter(Boolean).slice(0, 4);
}

export function PackageCard({ item: source }: PackageCardProps) {
  const edit = usePackageEdit(source.slug);
  const item = applyPackageEdit(source, edit);
  const displayName = getPackageDisplayName(item);
  const showCode = displayName !== item.name;
  const bullets = decisionBullets(item);

  return (
    <Card className="h-full overflow-hidden transition-transform duration-300 hover:-translate-y-1">
      {item.imageUrl ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#fff7f8]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.imageUrl}
            alt={displayName}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      ) : null}
      <CardHeader className="space-y-2">
        <Badge variant="secondary" className="w-fit">
          {lineBadge(item)}
        </Badge>
        <CardTitle className="text-lg leading-snug">{displayName}</CardTitle>
        {showCode ? (
          <p className="text-xs text-muted-foreground">Mã gói: {item.name}</p>
        ) : null}
      </CardHeader>
      <CardContent className="flex flex-1 flex-col space-y-3">
        <p className="text-2xl font-semibold text-[#ee0033]">{formatPublicPrice(item.price)}</p>
        <ul className="space-y-1.5 text-sm text-muted-foreground">
          {bullets.map((bullet) => (
            <li key={bullet}>• {bullet}</li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="mt-auto flex flex-col gap-2">
        <Button
          nativeButton={false}
          render={<Link href={`/lien-he?goi=${item.slug}`} />}
          className="w-full bg-[#ee0033] text-white hover:bg-[#d4002d]"
        >
          Tư vấn gói này
        </Button>
        <Button
          nativeButton={false}
          render={
            <Link
              href={`/goi-cuoc/xem?slug=${encodeURIComponent(item.slug)}`}
            />
          }
          variant="ghost"
          className="w-full text-muted-foreground"
        >
          Chi tiết
        </Button>
      </CardFooter>
    </Card>
  );
}
