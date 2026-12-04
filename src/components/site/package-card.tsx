"use client";

import Image from "next/image";
import Link from "next/link";
import { CircleCheck, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePackageEdit } from "@/components/site/package-edits-provider";
import {
  getPackageDisplayName,
  getPackagePromoLine,
  type ServicePackage,
} from "@/lib/content";
import { applyPackageEdit } from "@/lib/package-edits";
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
  code: string;
  title: string;
  rows: { kind: "check" | "pin"; text: string }[];
};

function CardShell({ item, iconSrc, code, title, rows }: CardShellProps) {
  const { amount, unit } = splitPrice(item.price);

  return (
    <article
      className={cn(
        "flex h-full min-w-0 flex-col rounded-[28px] border-2 border-solid border-[#ee0033] bg-white p-3 transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_-18px_rgba(238,0,51,0.55)]"
      )}
    >
      <div className="flex h-[132px] shrink-0 items-center justify-center rounded-[22px] bg-[#fff0f3]">
        {item.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.imageUrl}
            alt={title}
            className="h-full w-full rounded-[22px] object-cover"
          />
        ) : (
          <Image
            src={iconSrc}
            alt=""
            width={96}
            height={96}
            className="size-[88px] object-contain"
          />
        )}
      </div>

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
          <Button
            nativeButton={false}
            render={<Link href={`/lien-he?goi=${item.slug}`} />}
            className="h-12 w-full rounded-2xl bg-[#ee0033] text-[16px] font-bold text-white hover:bg-[#d4002d]"
          >
            Đăng ký
          </Button>
          <Link
            href={`/goi-cuoc/xem?slug=${encodeURIComponent(item.slug)}`}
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
      code={code}
      title={spaceSpeed(item.headline)}
      rows={[
        { kind: "check", text: equipment },
        { kind: "pin", text: area },
      ]}
    />
  );
}

function CatalogCard({ item }: { item: ServicePackage }) {
  const isTv = item.category === "truyen-hinh";
  const displayName = isTv
    ? getPackageDisplayName(item).replace(/^Truyền hình\s+/i, "TV ")
    : getPackageDisplayName(item);

  const iconSrc = isTv
    ? "/images/internet-giai-tri.png"
    : "/images/internet-gia-dinh.png";

  const rows: CardShellProps["rows"] = item.features
    .slice(0, 2)
    .map((text) => ({ kind: "check" as const, text }));

  return (
    <CardShell
      item={item}
      iconSrc={iconSrc}
      code={displayName}
      title={spaceSpeed(item.headline)}
      rows={rows}
    />
  );
}

export function PackageCard({ item: source }: PackageCardProps) {
  const edit = usePackageEdit(source.slug);
  const item = applyPackageEdit(source, edit);

  if (item.category === "internet") {
    return <InternetCatalogCard item={item} />;
  }
  return <CatalogCard item={item} />;
}
