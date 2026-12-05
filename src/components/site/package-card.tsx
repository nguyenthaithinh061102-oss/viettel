import Image from "next/image";
import Link from "next/link";
import { CircleCheck, MapPin } from "lucide-react";
import {
  getPackageDisplayName,
  getPackagePromoLine,
  type ServicePackage,
} from "@/lib/content";
import {
  getPackageImageUrl,
  seedImages,
} from "@/lib/content/promo-images";
import { cn } from "@/lib/utils";

type PackageCardProps = {
  item: ServicePackage;
};

/** Signature per subscription line (Wi‑Fi 6 / 7·1G / 7·2G / DN nhỏ / DN lớn). */
function internetPackageIcon(item: ServicePackage): string {
  const series = item.internetPricing?.series ?? "";
  if (series.includes("2 Gbps")) return "/images/signatures/wifi7-2g.png";
  if (series.includes("1 Gbps") || series.includes("Wi-Fi 7")) {
    return "/images/signatures/wifi7-1g.png";
  }
  if (series.includes("vừa & lớn") || series.includes("IP tĩnh")) {
    return "/images/signatures/dn-lon.png";
  }
  if (series.includes("Doanh nghiệp") || series.includes("IP động")) {
    return "/images/signatures/dn-nho.png";
  }
  const line = getPackagePromoLine(item);
  if (line === "wifi7") {
    return /2\s*Gbps/i.test(item.headline)
      ? "/images/signatures/wifi7-2g.png"
      : "/images/signatures/wifi7-1g.png";
  }
  if (line === "business") {
    return /tĩnh|VIP|F\d|Block/i.test(
      `${item.name} ${item.headline} ${item.features.join(" ")}`
    )
      ? "/images/signatures/dn-lon.png"
      : "/images/signatures/dn-nho.png";
  }
  return "/images/signatures/wifi6.png";
}

function cameraProductImage(item: ServicePackage): string {
  if (item.slug === "camera-1") return seedImages.cameraLanding;
  return getPackageImageUrl(item);
}

/** "500Mbps – 1Gbps" → "500 Mbps – 1 Gbps" */
function spaceSpeed(text: string): string {
  return text
    .replace(/(\d)\s*(Mbps|Gbps)/gi, "$1 $2")
    .replace(/\s*[–-]\s*/g, " – ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

/** "240.000đ/tháng" → { amount: "240.000đ", unit: "/tháng" } */
function splitPrice(price: string): { amount: string; unit: string } {
  const match = price.match(/^(.*?)\s*(\/\s*\S.*)$/);
  if (match) {
    return { amount: match[1].trim(), unit: match[2].replace(/\s+/g, "") };
  }
  return { amount: price, unit: "/tháng" };
}

type CardShellProps = {
  item: ServicePackage;
  iconSrc: string;
  imageAlt: string;
  code: string;
  title: string;
  rows: { kind: "check" | "pin"; text: string }[];
  /** `product` = camera photo; `icon` = flat signature; `wave` = internet pulse bg */
  mediaVariant?: "icon" | "product" | "wave";
};

/** Signature PNGs already include tile + Wi‑Fi badge - only the pulse backdrop is new. */
function WaveIconMedia({
  iconSrc,
  imageAlt,
}: {
  iconSrc: string;
  imageAlt: string;
}) {
  return (
    <div className="pkg-card-wave shrink-0">
      <span className="pkg-card-wave__ring" aria-hidden />
      <span className="pkg-card-wave__ring" aria-hidden />
      <span className="pkg-card-wave__ring" aria-hidden />
      <span className="pkg-card-wave__glow" aria-hidden />
      <div className="pkg-card-wave__tile">
        <Image
          src={iconSrc}
          alt={imageAlt}
          width={74}
          height={74}
          className="size-[74px] object-contain"
        />
      </div>
    </div>
  );
}

function CardShell({
  item,
  iconSrc,
  imageAlt,
  code,
  title,
  rows,
  mediaVariant = "icon",
}: CardShellProps) {
  const { amount, unit } = splitPrice(item.price);
  const isProduct = mediaVariant === "product";
  const isWave = mediaVariant === "wave";

  return (
    <article
      className={cn(
        "flex h-full min-w-0 flex-col rounded-[28px] border-2 border-solid border-[#ee0033] bg-white p-3 transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_-18px_rgba(238,0,51,0.55)]"
      )}
    >
      {isWave ? (
        <WaveIconMedia iconSrc={iconSrc} imageAlt={imageAlt} />
      ) : (
        <div
          className={cn(
            "relative shrink-0 overflow-hidden rounded-[22px]",
            isProduct
              ? "flex h-[168px] items-center justify-center bg-[#f7f7f8]"
              : "flex h-[132px] items-center justify-center bg-[#fff5f5]"
          )}
        >
          {isProduct ? (
            <Image
              src={iconSrc}
              alt={imageAlt}
              fill
              sizes="(max-width: 640px) 100vw, 33vw"
              className="object-contain p-4"
            />
          ) : (
            <Image
              src={iconSrc}
              alt={imageAlt}
              width={96}
              height={96}
              className="pkg-card-icon-wobble size-[88px] object-contain"
            />
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col px-1 pt-4">
        <p className="truncate text-[13px] leading-none font-semibold tracking-wide text-[#767676]">
          {code}
        </p>
        <h3 className="mt-1.5 text-[22px] leading-tight font-bold tracking-tight text-[#111]">
          {title}
        </h3>

        <ul className="mt-3 space-y-2">
          {rows.map((row) => (
            <li
              key={`${row.kind}-${row.text}`}
              className="flex items-center gap-2.5 text-[14px] text-[#444]"
            >
              {row.kind === "check" ? (
                <CircleCheck
                  className="size-5 shrink-0 text-[#ee0033]"
                  strokeWidth={2}
                  aria-hidden
                />
              ) : (
                <MapPin
                  className="size-5 shrink-0 text-[#a0a0a0]"
                  strokeWidth={2}
                  aria-hidden
                />
              )}
              <span className="min-w-0">{row.text}</span>
            </li>
          ))}
        </ul>

        <p className="mt-4 flex flex-wrap items-baseline gap-x-1.5">
          <span className="text-[30px] leading-none font-extrabold tracking-tight text-[#ee0033]">
            {amount}
          </span>
          <span className="text-[14px] font-medium text-[#8a8a8a]">{unit}</span>
        </p>

        <div className="mt-auto flex flex-col items-center pt-4">
          <Link
            href={`/lien-he?goi=${item.slug}`}
            className="inline-flex h-12 w-full items-center justify-center rounded-2xl bg-[linear-gradient(180deg,#ee2a3a_0%,#ee0033_48%,#c8101e_100%)] text-[16px] font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_22px_-12px_rgba(238,0,51,0.65)] transition hover:brightness-[1.03] active:translate-y-px"
          >
            Đăng ký
          </Link>
          <Link
            href={`/goi-cuoc/${item.slug}`}
            className="mt-3 text-[14px] font-semibold text-[#555] transition hover:text-[#ee0033]"
          >
            Xem chi tiết
          </Link>
        </div>
      </div>
    </article>
  );
}

function InternetCatalogCard({ item }: { item: ServicePackage }) {
  const displayName = getPackageDisplayName(item);
  const pricing = item.internetPricing;
  const code = displayName !== item.name ? item.name : displayName;
  const equipment = pricing?.equipment ?? item.features[0] ?? "Theo gói";
  const area = pricing?.areaZone ?? "Xã / Ngoại thành";

  return (
    <CardShell
      item={item}
      iconSrc={internetPackageIcon(item)}
      imageAlt={`Gói Internet ${displayName}`}
      code={code}
      title={spaceSpeed(item.headline)}
      rows={[
        { kind: "check", text: equipment },
        { kind: "pin", text: area },
      ]}
      mediaVariant="wave"
    />
  );
}

function CatalogCard({ item }: { item: ServicePackage }) {
  const isTv = item.category === "truyen-hinh";
  const isCamera = item.category === "camera";
  const displayName = isTv
    ? getPackageDisplayName(item).replace(/^Truyền hình\s+/i, "TV ")
    : getPackageDisplayName(item);

  const iconSrc = isCamera
    ? cameraProductImage(item)
    : isTv
      ? "/images/signatures/tv360.png"
      : getPackageImageUrl(item);

  const rows: CardShellProps["rows"] = item.features
    .slice(0, 2)
    .map((text) => ({ kind: "check" as const, text }));

  return (
    <CardShell
      item={item}
      iconSrc={iconSrc}
      imageAlt={
        isCamera
          ? `Camera Viettel - ${displayName}`
          : isTv
            ? `Truyền hình Viettel - ${displayName}`
            : displayName
      }
      code={isCamera ? item.name : displayName}
      title={
        isCamera
          ? spaceSpeed(item.displayName ?? item.headline)
          : spaceSpeed(item.headline)
      }
      rows={rows}
      mediaVariant={isCamera ? "product" : "icon"}
    />
  );
}

export function PackageCard({ item }: PackageCardProps) {
  if (item.category === "internet") {
    return <InternetCatalogCard item={item} />;
  }
  return <CatalogCard item={item} />;
}
