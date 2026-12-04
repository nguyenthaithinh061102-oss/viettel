import { areas } from "@/lib/content/areas";
import { contactInfo } from "@/lib/content/contact";
import { faqs } from "@/lib/content/faqs";
import {
  businessInstallPromos,
  installPromos,
  wifi6InstallPromos,
  wifi7InstallPromos,
} from "@/lib/content/install-promos";
import { packages } from "@/lib/content/packages";
import { posts } from "@/lib/content/posts";
import {
  getPackageImageUrl,
  getPostImageUrl,
  seedImages,
} from "@/lib/content/promo-images";
import type {
  FaqCategory,
  InstallPromo,
  InstallPromoLine,
  PackageCategory,
  PostCategory,
  ServicePackage,
} from "@/lib/content/types";

export * from "@/lib/content/types";
export {
  areas,
  businessInstallPromos,
  contactInfo,
  faqs,
  getPackageImageUrl,
  getPostImageUrl,
  installPromos,
  packages,
  posts,
  seedImages,
  wifi6InstallPromos,
  wifi7InstallPromos,
};

function withPackageImage(item: ServicePackage): ServicePackage {
  return {
    ...item,
    imageUrl: item.imageUrl ?? getPackageImageUrl(item),
  };
}

/**
 * Landing signatures: one distinctive pack per service line —
 * Internet shows Wi‑Fi 6 + Wi‑Fi 7 + Doanh nghiệp (not three of the same type).
 */
const LANDING_PACKAGE_SLUGS: Partial<Record<PackageCategory, string[]>> = {
  internet: ["netvt2-t", "giga1", "pro1"],
  "truyen-hinh": ["tv-basic", "tv-family", "tv-sport"],
  camera: ["camera-1", "camera-2", "camera-4"],
};

export type PackageGroup = {
  key: string;
  /** Khớp `internetPricing.series` để filter */
  title: string;
  /** Nhãn banner kiểu flyer */
  bannerLabel: string;
  description: string;
  promoLine: InstallPromoLine;
  /** Hiện lưới ưu đãi ngay dưới banner (tránh lặp) */
  showPromos: boolean;
  items: ServicePackage[];
};

const INTERNET_SERIES_ORDER: Omit<PackageGroup, "items">[] = [
  {
    key: "wifi6-xa",
    title: "Wi-Fi 6 · Xã / Ngoại thành",
    bannerLabel: "Gói cước Internet Wi-Fi 6",
    description:
      "Áp dụng địa bàn xã / ngoại thành · NETVT & MESHVT · có combo truyền hình App/Box · ưu đãi khi đóng trước 6–12 tháng.",
    promoLine: "wifi6",
    showPromos: true,
  },
  {
    key: "wifi7-1g",
    title: "Wi-Fi 7 · 1 Gbps",
    bannerLabel: "Gói cước Internet 1 Gbps",
    description:
      "Modem Wi-Fi 7 · không đóng trước · không đặt cọc · GIGA1–4, GigaPro1, GigaVip1.",
    promoLine: "wifi7",
    showPromos: true,
  },
  {
    key: "wifi7-2g",
    title: "Wi-Fi 7 · 2 Gbps",
    bannerLabel: "Gói cước Internet 2 Gbps",
    description:
      "Siêu tốc 2 Gbps · Modem / Mesh Wi-Fi 7 · GIGA6–8, GigaPro2, GigaVip2 (cùng điều kiện lắp Wi-Fi 7).",
    promoLine: "wifi7",
    showPromos: false,
  },
  {
    key: "dn-nho",
    title: "Doanh nghiệp nhỏ · IP động",
    bannerLabel: "Doanh nghiệp nhỏ · IP động",
    description:
      "PRO / MESHPRO — băng thông trong nước + quốc tế cam kết · giá đã gồm VAT · phí hòa mạng 300.000đ.",
    promoLine: "business",
    showPromos: true,
  },
  {
    key: "dn-lon",
    title: "Doanh nghiệp vừa & lớn · IP tĩnh",
    bannerLabel: "Doanh nghiệp vừa & lớn · IP tĩnh",
    description:
      "VIP / F-series — IP WAN tĩnh, Block IP · giá đã gồm VAT · phí hòa mạng 300.000đ.",
    promoLine: "business",
    showPromos: false,
  },
];

export function getPackagePromoLine(
  item: ServicePackage
): InstallPromoLine | null {
  if (item.category === "truyen-hinh") return "tv";
  if (item.category === "camera") return "camera";
  if (item.category !== "internet") return null;

  const series = item.internetPricing?.series ?? "";
  const slug = item.slug;
  if (slug.startsWith("moi-") && !series) return null;
  if (series.includes("Doanh nghiệp")) return "business";
  if (series.includes("Wi-Fi 7")) return "wifi7";
  if (series.includes("Wi-Fi 6")) return "wifi6";
  if (series.includes("Camera")) return "camera";
  if (slug.startsWith("giga")) return "wifi7";
  if (/^(pro\d|meshpro|vip\d|f\d)/.test(slug)) return "business";
  if (slug.startsWith("netcb") || slug.startsWith("meshcb")) return "camera";
  if (slug.startsWith("netvt") || slug.startsWith("meshvt")) return "wifi6";
  return null;
}

export function isWifi7Package(item: ServicePackage): boolean {
  return getPackagePromoLine(item) === "wifi7";
}

export function getInstallPromosForPackage(
  item: ServicePackage
): InstallPromo[] {
  const line = getPackagePromoLine(item);
  if (!line) return [];
  return getInstallPromosByLine(line);
}

export function getInstallPromosByLine(
  line: InstallPromoLine
): InstallPromo[] {
  if (line === "wifi7") return wifi7InstallPromos;
  if (line === "business") return businessInstallPromos;
  if (line === "wifi6") return wifi6InstallPromos;
  return [];
}

export function getPackagesByCategory(category: PackageCategory) {
  return packages
    .filter((item) => item.category === category)
    .map(withPackageImage);
}

export function getPackageBySlug(slug: string) {
  const item = packages.find((pkg) => pkg.slug === slug);
  return item ? withPackageImage(item) : undefined;
}

export function getPackageDisplayName(item: ServicePackage) {
  return item.displayName || item.name;
}

/** ~3 gói cơ bản cho landing; trang danh mục mới hiện đủ */
export function getLandingPackages(
  category: PackageCategory,
  limit = 3
): ServicePackage[] {
  const preferred = LANDING_PACKAGE_SLUGS[category];
  if (preferred?.length) {
    return preferred
      .map((slug) => getPackageBySlug(slug))
      .filter((item): item is ServicePackage => Boolean(item))
      .slice(0, limit);
  }
  return getPackagesByCategory(category).slice(0, limit);
}

export function getInternetPackageGroups(): PackageGroup[] {
  const internet = getPackagesByCategory("internet");
  return INTERNET_SERIES_ORDER.map((group) => ({
    ...group,
    items: internet.filter(
      (item) => item.internetPricing?.series === group.title
    ),
  })).filter((group) => group.items.length > 0);
}

export function getFeaturedPackages() {
  return packages.filter((item) => item.highlight).map(withPackageImage);
}

export function getAreaBySlug(slug: string) {
  return areas.find((item) => item.slug === slug);
}

export function getPostBySlug(slug: string) {
  return posts.find((item) => item.slug === slug);
}

export function getPostsByCategory(category: PostCategory) {
  return posts.filter((item) => item.category === category);
}

export function getFaqsByCategory(category?: FaqCategory) {
  if (!category) return faqs;
  return faqs.filter((item) => item.category === category);
}

export function getRelatedPackages(slug: string, limit = 3) {
  const current = getPackageBySlug(slug);
  if (!current) return packages.slice(0, limit).map(withPackageImage);
  const sameSeries = current.internetPricing?.series;
  const related = packages.filter((item) => {
    if (item.category !== current.category || item.slug === slug) return false;
    if (sameSeries && item.internetPricing?.series) {
      return item.internetPricing.series === sameSeries;
    }
    return true;
  });
  if (related.length >= limit) {
    return related.slice(0, limit).map(withPackageImage);
  }
  return packages
    .filter(
      (item) => item.category === current.category && item.slug !== slug
    )
    .slice(0, limit)
    .map(withPackageImage);
}
