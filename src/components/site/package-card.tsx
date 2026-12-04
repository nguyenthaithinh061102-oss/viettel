import Link from "next/link";
import { Cctv, MonitorPlay, Wifi } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  getPackageDisplayName,
  getPackagePromoLine,
  type ServicePackage,
} from "@/lib/content";
import { cn } from "@/lib/utils";

type PackageCardProps = {
  item: ServicePackage;
};

function internetLineLabel(item: ServicePackage): string {
  const line = getPackagePromoLine(item);
  if (line === "wifi6") return "Wi‑Fi 6 · Xã/ngoại thành";
  if (line === "wifi7") return "Wi‑Fi 7 · Nhà ở";
  if (line === "business") return "Doanh nghiệp";
  return "Internet";
}

function cloudDays(item: ServicePackage): string | null {
  const cloud = item.features.find((f) => /cloud|lưu/i.test(f));
  return cloud ?? item.priceNote ?? null;
}

function PackageActions({
  item,
  tone = "light",
}: {
  item: ServicePackage;
  tone?: "light" | "dark";
}) {
  return (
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
        render={<Link href={`/goi-cuoc/${item.slug}`} />}
        variant="ghost"
        className={
          tone === "dark"
            ? "w-full text-white/55 hover:bg-white/10 hover:text-white"
            : "w-full text-muted-foreground"
        }
      >
        Chi tiết
      </Button>
    </CardFooter>
  );
}

function InternetSignature({ item }: { item: ServicePackage }) {
  const displayName = getPackageDisplayName(item);
  const showCode = displayName !== item.name;
  const pricing = item.internetPricing;
  const line = getPackagePromoLine(item);

  return (
    <Card
      className={cn(
        "h-full overflow-hidden border-t-4 transition-transform duration-300 hover:-translate-y-1",
        line === "business"
          ? "border-t-[#0b1220]"
          : line === "wifi7"
            ? "border-t-[#ee0033]"
            : "border-t-[#c45c26]"
      )}
    >
      <div className="relative bg-[#0b1220] px-5 py-5 text-white">
        <div className="flex items-start justify-between gap-3">
          <Badge className="border-transparent bg-[#ee0033] text-white hover:bg-[#ee0033]">
            {internetLineLabel(item)}
          </Badge>
          <Wifi className="size-5 text-[#ee0033]" aria-hidden />
        </div>
        <p className="mt-4 text-xs tracking-[0.18em] text-white/45 uppercase">
          Tốc độ cam kết
        </p>
        <p className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
          {item.headline}
        </p>
        {pricing?.equipment ? (
          <p className="mt-2 text-sm text-white/60">{pricing.equipment}</p>
        ) : null}
      </div>
      <CardHeader className="space-y-1">
        <CardTitle className="text-lg leading-snug">{displayName}</CardTitle>
        {showCode ? (
          <p className="text-xs text-muted-foreground">Mã gói: {item.name}</p>
        ) : null}
      </CardHeader>
      <CardContent className="flex flex-1 flex-col space-y-3">
        <p className="text-2xl font-semibold text-[#ee0033]">{item.price}</p>
        <ul className="space-y-1.5 text-sm text-muted-foreground">
          {pricing?.areaZone ? <li>• Địa bàn: {pricing.areaZone}</li> : null}
          {pricing?.ipType ? <li>• {pricing.ipType}</li> : null}
          <li>• {item.installFee}</li>
        </ul>
      </CardContent>
      <PackageActions item={item} />
    </Card>
  );
}

function TvSignature({ item }: { item: ServicePackage }) {
  const displayName = getPackageDisplayName(item).replace(
    /^Truyền hình\s+/i,
    "TV "
  );
  const match = item.headline.match(/^(\d+\+?)\s*(.*)$/);
  const main = match?.[1] ?? item.headline;
  const unit = match?.[2] || "kênh";
  const tier =
    item.slug === "tv-sport"
      ? "Thể thao"
      : item.slug === "tv-family"
        ? "Gia đình"
        : "Cơ bản";

  return (
    <Card className="h-full overflow-hidden transition-transform duration-300 hover:-translate-y-1">
      <div className="relative overflow-hidden bg-[#0b1220] px-5 py-5 text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-8 -right-6 size-28 rounded-full bg-[#ee0033]/30 blur-2xl"
        />
        <div className="relative flex items-start justify-between gap-3">
          <Badge className="border-transparent bg-[#ee0033] text-white hover:bg-[#ee0033]">
            {tier}
          </Badge>
          <MonitorPlay className="size-5 text-[#ee0033]" aria-hidden />
        </div>
        <p className="relative mt-4 text-xs tracking-[0.16em] text-white/45 uppercase">
          Số kênh
        </p>
        <p className="relative mt-1 flex items-baseline gap-2">
          <span className="text-4xl font-semibold tracking-tight">{main}</span>
          <span className="text-base font-medium text-[#ff8aa3]">{unit}</span>
        </p>
        {item.promo ? (
          <p className="relative mt-2 text-sm text-white/65">{item.promo}</p>
        ) : null}
      </div>
      <CardHeader className="space-y-1">
        <CardTitle className="text-lg leading-snug">{displayName}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col space-y-3">
        <p className="text-2xl font-semibold text-[#ee0033]">{item.price}</p>
        <ul className="space-y-1.5 text-sm text-muted-foreground">
          {item.features.slice(0, 3).map((feature) => (
            <li key={feature}>• {feature}</li>
          ))}
        </ul>
      </CardContent>
      <PackageActions item={item} />
    </Card>
  );
}

function CameraSignature({ item }: { item: ServicePackage }) {
  const displayName = getPackageDisplayName(item);
  const cloud = cloudDays(item);
  const days = cloud?.match(/(\d+)\s*ngày/i)?.[1];
  const eyes = Number.parseInt(item.headline, 10);
  const eyeCount = Number.isFinite(eyes) ? eyes : 1;

  return (
    <Card className="h-full overflow-hidden transition-transform duration-300 hover:-translate-y-1">
      <div className="relative overflow-hidden bg-[#0b1220] px-5 py-5 text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-4 bottom-0 size-24 rounded-full bg-[#ee0033]/25 blur-2xl"
        />
        <div className="relative flex items-start justify-between gap-3">
          <Badge className="border-transparent bg-[#ee0033] text-white hover:bg-[#ee0033]">
            {eyeCount} mắt
          </Badge>
          <Cctv className="size-5 text-[#ee0033]" aria-hidden />
        </div>
        <p className="relative mt-4 text-xs tracking-[0.16em] text-white/45 uppercase">
          {days ? "Lưu Cloud" : "Số mắt"}
        </p>
        <p className="relative mt-1 flex items-baseline gap-2">
          <span className="text-4xl font-semibold tracking-tight">
            {days ?? eyeCount}
          </span>
          <span className="text-base font-medium text-[#ff8aa3]">
            {days ? "ngày lưu" : "mắt camera"}
          </span>
        </p>
        <p className="relative mt-2 text-sm text-white/65">
          {eyeCount} vị trí giám sát
        </p>
      </div>
      <CardHeader className="space-y-1">
        <CardTitle className="text-lg leading-snug">{displayName}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col space-y-3">
        <p className="text-2xl font-semibold text-[#ee0033]">{item.price}</p>
        <ul className="space-y-1.5 text-sm text-muted-foreground">
          {item.features.slice(0, 2).map((feature) => (
            <li key={feature}>• {feature}</li>
          ))}
          <li>• Lắp đặt: {item.installFee}</li>
        </ul>
      </CardContent>
      <PackageActions item={item} />
    </Card>
  );
}

export function PackageCard({ item }: PackageCardProps) {
  if (item.category === "internet") {
    return <InternetSignature item={item} />;
  }
  if (item.category === "truyen-hinh") {
    return <TvSignature item={item} />;
  }
  return <CameraSignature item={item} />;
}
