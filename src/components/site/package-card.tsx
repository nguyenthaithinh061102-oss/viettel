import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CircleCheck, Flame, MapPin, Users } from "lucide-react";
import {
  getPackageBySlug,
  getPackageDisplayName,
  type ServicePackage,
} from "@/lib/content";
import {
  packageDetailPath,
  packagePreviewPath,
} from "@/lib/content/package-paths";
import {
  isUploadedPackageImage,
  packageSignatureUrl,
} from "@/lib/content/promo-images";
import { cn } from "@/lib/utils";

type PackageCardProps = {
  item: ServicePackage;
  detailHref?: string;
  /** Xem trước trong quản trị: cùng giao diện, không điều hướng. */
  preview?: boolean;
};

function packageDetailHref(item: ServicePackage, detailHref?: string) {
  if (detailHref) return detailHref;
  return getPackageBySlug(item.slug)
    ? packageDetailPath(item)
    : packagePreviewPath(item);
}

function uploadedPackageImage(item: ServicePackage): string {
  return isUploadedPackageImage(item.imageUrl) ? item.imageUrl!.trim() : "";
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

/** Giá 2 vùng đã biết (Wi-Fi 6) — fallback khi priceNote bị ghi đè / thiếu. */
const DUAL_ZONE_BY_SLUG: Record<string, { ngoai: string; noi: string }> = {
  "netvt01-t": { ngoai: "195.000đ", noi: "235.000đ" },
  "netvt2-t": { ngoai: "240.000đ", noi: "265.000đ" },
  "meshvt1-t": { ngoai: "210.000đ", noi: "255.000đ" },
  "meshvt2-t": { ngoai: "245.000đ", noi: "289.000đ" },
  "meshvt3-t": { ngoai: "299.000đ", noi: "359.000đ" },
};

/** "Ngoại thành 195.000đ · Nội thành 235.000đ" from priceNote or known map. */
function dualZonePriceHint(item: ServicePackage): string | null {
  const note = item.priceNote ?? "";
  const both = note.match(
    /ngoại\s*thành\s+([\d.]+đ)[\s\S]{0,12}?nội\s*thành\s+([\d.]+đ)/i
  );
  if (both) {
    return `Ngoại thành ${both[1]} · Nội thành ${both[2]}`;
  }
  const inner = note.match(/nội\s*thành\s+([\d.]+đ)/i);
  if (inner) {
    const ngoai = item.price.replace(/\s*\/\s*tháng/i, "").trim();
    return `Ngoại thành ${ngoai} · Nội thành ${inner[1]}`;
  }
  const known = DUAL_ZONE_BY_SLUG[item.slug];
  if (known) {
    return `Ngoại thành ${known.ngoai} · Nội thành ${known.noi}`;
  }
  return null;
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
  detailHref?: string;
  preview?: boolean;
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
          className="size-[74px] object-contain max-md:size-12"
        />
      </div>
    </div>
  );
}

export function PackageCardMedia({
  iconSrc,
  imageAlt,
  mediaVariant = "icon",
}: {
  iconSrc: string;
  imageAlt: string;
  mediaVariant?: "icon" | "product" | "wave";
}) {
  if (mediaVariant === "wave") {
    return <WaveIconMedia iconSrc={iconSrc} imageAlt={imageAlt} />;
  }

  const isProduct = mediaVariant === "product";
  return (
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
          className="object-cover"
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
  );
}

export function packageCardVisual(item: ServicePackage) {
  const uploaded = uploadedPackageImage(item);
  const iconSrc = uploaded || packageSignatureUrl(item);
  const displayName = getPackageDisplayName(item);
  if (item.category === "internet") {
    return {
      iconSrc,
      imageAlt: `Gói Internet ${displayName}`,
      mediaVariant: uploaded ? ("product" as const) : ("wave" as const),
    };
  }
  if (item.category === "camera") {
    return {
      iconSrc,
      imageAlt: `Camera Viettel - ${displayName}`,
      mediaVariant: "product" as const,
    };
  }
  return {
    iconSrc,
    imageAlt: `Truyền hình Viettel - ${displayName}`,
    mediaVariant: uploaded ? ("product" as const) : ("icon" as const),
  };
}

const BESTSELLER_SLUGS = new Set(["netvt01-t", "meshvt2-t"]);

function CardShell({
  item,
  iconSrc,
  imageAlt,
  code,
  title,
  rows,
  mediaVariant = "icon",
  detailHref,
  preview = false,
  priceHint,
}: CardShellProps & { priceHint?: string | null }) {
  const { amount, unit } = splitPrice(item.price);
  const isBestseller = BESTSELLER_SLUGS.has(item.slug);

  const registerLabel = `Đăng ký ${code}`;
  const detailHrefResolved = packageDetailHref(item, detailHref);

  return (
    <article
      className={cn(
        "relative flex h-full min-w-0 flex-col rounded-[28px] border-2 border-solid bg-white p-3 transition duration-300 hover:-translate-y-1 max-md:rounded-2xl max-md:p-2",
        isBestseller
          ? "border-[#ee0033] shadow-[0_14px_28px_-16px_rgba(238,0,51,0.45)] ring-2 ring-[#ee0033]/15 hover:shadow-[0_18px_36px_-14px_rgba(238,0,51,0.55)]"
          : "border-[#ee0033] hover:shadow-[0_16px_32px_-18px_rgba(238,0,51,0.55)]"
      )}
    >
      {isBestseller ? (
        <span
          className="pointer-events-none absolute -top-2.5 -right-2.5 z-30 flex size-9 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#ffe566] to-[#f5c518] shadow-[0_4px_14px_rgba(245,197,24,0.55)] max-md:size-7 max-md:-top-2 max-md:-right-2"
          aria-hidden
        >
          <Flame className="size-4 fill-[#ee0033] text-[#ee0033] max-md:size-3.5" />
        </span>
      ) : null}
      {!preview ? (
        <Link
          href={detailHrefResolved}
          aria-label={`Xem chi tiết ${title}`}
          className="absolute inset-0 z-10 rounded-[inherit]"
        />
      ) : null}
      <PackageCardMedia
        iconSrc={iconSrc}
        imageAlt={imageAlt}
        mediaVariant={mediaVariant}
      />

      <div
        className={cn(
          "flex flex-1 flex-col px-1 pt-4",
          !preview && "pointer-events-none relative z-20 max-md:px-0.5 max-md:pt-2.5"
        )}
      >
        <p className="truncate text-lg leading-none font-bold tracking-wide text-brand max-md:text-[11px]">
          {code}
        </p>
        <h3 className="mt-1.5 text-[22px] leading-tight font-bold tracking-tight text-[#111] max-md:mt-1 max-md:text-base">
          {title}
        </h3>

        <ul className="mt-3 space-y-2 max-md:mt-2 max-md:space-y-1">
          {rows.map((row) => (
            <li
              key={`${row.kind}-${row.text}`}
              className="flex items-center gap-2.5 text-[14px] text-body max-md:gap-1.5 max-md:text-xs max-md:leading-snug"
            >
              {row.kind === "check" ? (
                <CircleCheck
                  className="size-5 shrink-0 text-brand max-md:size-3.5"
                  strokeWidth={2}
                  aria-hidden
                />
              ) : (
                <MapPin
                  className="size-5 shrink-0 text-body max-md:size-3.5"
                  strokeWidth={2}
                  aria-hidden
                />
              )}
              <span className="min-w-0">{row.text}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-4 max-md:pt-2.5">
          <p className="flex flex-wrap items-baseline gap-x-1.5">
            <span className="text-[30px] leading-none font-extrabold tracking-tight text-brand max-md:text-lg">
              {amount}
            </span>
            <span className="text-[14px] font-medium text-body max-md:text-xs">
              {unit}
            </span>
          </p>
          {priceHint ? (
            <p className="mt-1.5 text-[13px] leading-snug text-body max-md:text-[11px]">
              {priceHint}
            </p>
          ) : null}

          {isBestseller ? (
            <div
              className={cn(
                "mt-4 flex flex-col items-center",
                !preview && "pointer-events-auto"
              )}
            >
              <div className="relative w-full pt-3">
                <span className="pointer-events-none absolute top-0 left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-1 rounded-full border border-[#f0c14b]/80 bg-gradient-to-b from-[#ffe566] to-[#f5c518] px-2.5 py-0.5 text-[10px] font-bold tracking-wide whitespace-nowrap text-[#3d2a00] shadow-[0_2px_8px_rgba(245,197,24,0.45)] max-md:px-2 max-md:text-[9px]">
                  <Flame
                    className="size-3 shrink-0 fill-[#ee0033] text-[#ee0033] max-md:size-2.5"
                    aria-hidden
                  />
                  Được chọn nhiều nhất
                </span>
                {preview ? (
                  <div className="inline-flex h-12 w-full items-center justify-center gap-1.5 rounded-2xl border-2 border-[#f5c518] bg-[#ee0033] text-[15px] font-bold text-white shadow-[0_10px_22px_-12px_rgba(200,16,27,0.65)] max-md:h-10 max-md:text-xs">
                    {registerLabel}
                    <ArrowRight
                      className="size-4 shrink-0 max-md:size-3.5"
                      aria-hidden
                    />
                  </div>
                ) : (
                  <Link
                    href={`/lien-he?goi=${item.slug}`}
                    aria-label={`Đăng ký gói ${title}`}
                    className="inline-flex h-12 w-full items-center justify-center gap-1.5 rounded-2xl border-2 border-[#f5c518] bg-[#ee0033] text-[15px] font-bold text-white shadow-[0_10px_22px_-12px_rgba(200,16,27,0.65)] transition hover:bg-brand-hover active:translate-y-px max-md:h-10 max-md:text-xs"
                  >
                    {registerLabel}
                    <ArrowRight
                      className="size-4 shrink-0 max-md:size-3.5"
                      aria-hidden
                    />
                  </Link>
                )}
              </div>
              <p className="mt-2.5 flex items-center justify-center gap-1.5 text-center text-[12px] leading-snug text-body max-md:text-[10px]">
                <Users
                  className="size-3.5 shrink-0 text-body max-md:size-3"
                  aria-hidden
                />
                Gói được khách hàng đăng ký nhiều nhất
              </p>
              {preview ? (
                <div className="mt-1.5 text-[13px] font-semibold text-body underline underline-offset-2 max-md:text-[11px]">
                  Xem chi tiết
                </div>
              ) : (
                <Link
                  href={detailHrefResolved}
                  aria-label={`Xem chi tiết gói ${title}`}
                  className="mt-1.5 text-[13px] font-semibold text-body underline underline-offset-2 transition hover:text-brand max-md:text-[11px]"
                >
                  Xem chi tiết
                </Link>
              )}
            </div>
          ) : (
            <div
              className={cn(
                "mt-4 flex flex-col items-center",
                !preview &&
                  "pointer-events-auto max-md:flex-row max-md:items-stretch max-md:gap-1.5"
              )}
            >
              {preview ? (
                <div className="inline-flex h-12 w-full items-center justify-center rounded-2xl bg-brand text-[16px] font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_22px_-12px_rgba(200,16,27,0.65)]">
                  {registerLabel}
                </div>
              ) : (
                <Link
                  href={`/lien-he?goi=${item.slug}`}
                  aria-label={`Đăng ký gói ${title}`}
                  className="inline-flex h-12 w-full items-center justify-center rounded-2xl bg-brand text-[16px] font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_22px_-12px_rgba(200,16,27,0.65)] transition hover:bg-brand-hover active:translate-y-px max-md:h-9 max-md:min-w-0 max-md:flex-1 max-md:rounded-lg max-md:px-1 max-md:text-xs"
                >
                  {registerLabel}
                </Link>
              )}
              {preview ? (
                <div className="mt-3 text-[14px] font-semibold text-body">
                  Xem chi tiết
                </div>
              ) : (
                <Link
                  href={detailHrefResolved}
                  aria-label={`Xem chi tiết gói ${title}`}
                  className="mt-3 text-[14px] font-semibold text-body transition hover:text-brand max-md:mt-0 max-md:inline-flex max-md:h-9 max-md:min-w-0 max-md:flex-1 max-md:items-center max-md:justify-center max-md:rounded-lg max-md:border max-md:border-[#e3dede] max-md:px-1 max-md:text-xs"
                >
                  Xem chi tiết
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function InternetCatalogCard({
  item,
  detailHref,
  preview,
}: {
  item: ServicePackage;
  detailHref?: string;
  preview?: boolean;
}) {
  const displayName = getPackageDisplayName(item);
  const pricing = item.internetPricing;
  const code = displayName !== item.name ? item.name : displayName;
  const equipment = pricing?.equipment ?? item.features[0] ?? "Theo gói";
  const area = pricing?.areaZone?.trim() || "Xã / Ngoại thành";

  const uploaded = uploadedPackageImage(item);
  const smokeBySlug: Record<string, string> = {
    "netvt2-t": "Tặng 1 cảm biến khói · Hà Nội và TP. Hồ Chí Minh",
    "meshvt2-t": "Tặng 2 cảm biến khói · Hà Nội và TP. Hồ Chí Minh",
    "meshvt3-t": "Tặng 4 cảm biến khói · Hà Nội và TP. Hồ Chí Minh",
  };
  const smokeGift =
    item.features.find((line) => line.toLowerCase().includes("cảm biến khói")) ??
    smokeBySlug[item.slug];

  return (
    <CardShell
      item={item}
      iconSrc={uploaded || packageSignatureUrl(item)}
      imageAlt={`Gói Internet ${displayName}`}
      code={code}
      title={spaceSpeed(item.headline)}
      priceHint={dualZonePriceHint(item)}
      rows={[
        { kind: "check", text: equipment },
        ...(smokeGift ? [{ kind: "check" as const, text: smokeGift }] : []),
        { kind: "pin", text: area },
      ]}
      mediaVariant={uploaded ? "product" : "wave"}
      detailHref={detailHref}
      preview={preview}
    />
  );
}

function CatalogCard({
  item,
  detailHref,
  preview,
}: {
  item: ServicePackage;
  detailHref?: string;
  preview?: boolean;
}) {
  const isTv = item.category === "truyen-hinh";
  const isCamera = item.category === "camera";
  const displayName = isTv
    ? getPackageDisplayName(item).replace(/^Truyền hình\s+/i, "TV ")
    : getPackageDisplayName(item);

  const uploaded = uploadedPackageImage(item);
  const iconSrc = uploaded || packageSignatureUrl(item);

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
      priceHint={dualZonePriceHint(item)}
      rows={rows}
      mediaVariant={uploaded || isCamera ? "product" : "icon"}
      detailHref={detailHref}
      preview={preview}
    />
  );
}

export function PackageCard({ item, detailHref, preview }: PackageCardProps) {
  if (item.category === "internet") {
    return (
      <InternetCatalogCard item={item} detailHref={detailHref} preview={preview} />
    );
  }
  return <CatalogCard item={item} detailHref={detailHref} preview={preview} />;
}
