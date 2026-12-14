import type { ServicePackage } from "@/lib/content/types";

/** Clean product / lifestyle seed art under /public/seed */

export const seedImages = {
  wifi6Modem: "/seed/wifi6-modem.webp",
  /** Landing service tile only */
  wifiLanding: "/seed/wifi-landing.webp",
  serviceTileBg: "/seed/service-tile-bg.webp",
  wifi7Modem: "/seed/wifi7-modem.webp",
  meshNodes: "/seed/mesh-nodes.webp",
  businessRouter: "/seed/business-router.webp",
  tv360: "/seed/tv360.webp",
  /** Landing service tile only - TV360 SmartTV screenshot */
  tv360SmartTv: "/seed/tv360-smart.webp",
  tvSports: "/seed/tv-sports-stock.webp",
  cameraIndoor: "/seed/camera-indoor.webp",
  /** Landing service tile only */
  cameraLanding: "/seed/camera-landing.webp",
  cameraOutdoor: "/seed/camera-outdoor.webp",
  homeInternet: "/seed/home-internet.webp",
  /** Landing hero - tốc độ vượt trội banner (static WebP; prefer 400w on mobile) */
  landingHeroWifi6: "/seed/landing-hero-speed.webp",
  landingHeroWifi6Sm: "/seed/landing-hero-speed-400.webp",
  /** Internet page split hero - lifestyle / promo cover */
  internetHeroCover: "/seed/internet-hero-cover.jpg",
  /** Internet page illustration hero - family + Wi‑Fi art (right column) */
  internetHeroFamily: "/seed/internet-hero-family.webp",
  homeExterior: "/seed/home-exterior.webp",
  /** Landing - trust section devices (monitor + tablet) */
  whyTrustDevices: "/seed/why-trust-devices.webp",
  office: "/seed/office.webp",
  newsSecurity: "/seed/news-security.webp",
  /** Site-wide OG - marketing register banner */
  og: "/og-default.jpg",
  register: "/promo/register.jpg",
} as const;

/** @deprecated prefer seedImages - kept for older imports */
export const promoImages = {
  register: seedImages.og,
  registerPromo: seedImages.register,
  internetWifi6: seedImages.wifi6Modem,
  internetSafeHome: seedImages.homeInternet,
  internetSmokeSensor: seedImages.meshNodes,
  internetPriceList: seedImages.wifi6Modem,
  tv360: seedImages.tv360,
  cameraHome: seedImages.cameraIndoor,
} as const;

function internetLine(
  item: ServicePackage
): "wifi6" | "wifi7" | "business" | null {
  if (item.category !== "internet") return null;
  const series = item.internetPricing?.series ?? "";
  if (series.includes("Doanh nghiệp")) return "business";
  if (series.includes("Wi-Fi 7")) return "wifi7";
  return "wifi6";
}

export function servicePromoImage(
  category: "internet" | "truyen-hinh" | "camera" | string
) {
  if (category === "truyen-hinh" || category === "tv") {
    return seedImages.tv360;
  }
  if (category === "camera") {
    return seedImages.cameraIndoor;
  }
  return seedImages.wifi6Modem;
}

type PackageSignatureInput = Pick<
  ServicePackage,
  "category" | "slug" | "name" | "headline" | "internetPricing"
> & {
  features?: string[];
  imageUrl?: string;
};

/** Remote file chosen in admin. Local /seed and signature art are not uploads. */
export function isUploadedPackageImage(url?: string | null): boolean {
  return /^https?:\/\//i.test(url?.trim() ?? "");
}

function signaturePromoLine(
  item: PackageSignatureInput
): "wifi6" | "wifi7" | "business" | null {
  if (item.category !== "internet") return null;
  const series = item.internetPricing?.series ?? "";
  if (series.includes("Doanh nghiệp")) return "business";
  if (series.includes("Wi-Fi 7")) return "wifi7";
  return "wifi6";
}

/** Icon the public card already shows when the package has no uploaded photo. */
export function packageSignatureUrl(item: PackageSignatureInput): string {
  if (item.category === "truyen-hinh") return "/images/signatures/tv360.png";
  if (item.category === "camera") {
    if (
      item.imageUrl?.startsWith("/images/") ||
      (item.imageUrl?.startsWith("/seed/") &&
        !item.imageUrl.includes("camera-outdoor") &&
        !item.imageUrl.includes("camera-indoor"))
    ) {
      return item.imageUrl;
    }
    return seedImages.cameraLanding;
  }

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

  const line = signaturePromoLine(item);
  if (line === "wifi7") {
    return /2\s*Gbps/i.test(item.headline)
      ? "/images/signatures/wifi7-2g.png"
      : "/images/signatures/wifi7-1g.png";
  }
  if (line === "business") {
    return /tĩnh|VIP|F\d|Block/i.test(
      `${item.name} ${item.headline} ${(item.features ?? []).join(" ")}`
    )
      ? "/images/signatures/dn-lon.png"
      : "/images/signatures/dn-nho.png";
  }
  return "/images/signatures/wifi6.png";
}

/** Product image matching package line / slug for cards & admin seed. */
export function getPackageImageUrl(item: ServicePackage): string {
  if (item.imageUrl) return item.imageUrl;

  if (item.category === "truyen-hinh") {
    if (item.slug === "tv-sport") return seedImages.tvSports;
    return seedImages.tv360;
  }

  if (item.category === "camera") {
    if (item.slug === "camera-1") return seedImages.cameraIndoor;
    return seedImages.cameraOutdoor;
  }

  const line = internetLine(item);
  if (line === "business") return seedImages.businessRouter;
  if (line === "wifi7") return seedImages.wifi7Modem;
  if (/mesh/i.test(item.slug) || /mesh/i.test(item.name)) {
    return seedImages.meshNodes;
  }
  return seedImages.wifi6Modem;
}

export function getPostImageUrl(slug: string): string {
  if (slug.includes("camera")) return seedImages.cameraIndoor;
  if (slug.includes("uu-dai")) return seedImages.homeInternet;
  if (slug.includes("mat-khau") || slug.includes("wifi")) {
    return seedImages.wifi6Modem;
  }
  if (slug.includes("fiber") || slug.includes("goi")) {
    return seedImages.homeInternet;
  }
  return seedImages.homeExterior;
}
