import { contactInfo } from "@/lib/content/contact";

/**
 * Site-wide SEO defaults.
 * TODO: đặt NEXT_PUBLIC_SITE_URL = domain production (hiện .env.local đang localhost).
 * TODO: thêm ảnh OG 1200×630 tại /public/og-default.png khi có.
 */
export const siteConfig = {
  name: "Viettel địa bàn",
  titleDefault: "Viettel — Internet, Truyền hình, Camera",
  titleTemplate: "%s | Viettel",
  description:
    "Tư vấn lắp đặt Internet Fiber Viettel, Truyền hình và Camera theo địa bàn. Bảng giá Wi-Fi 6, Wi-Fi 7, gói doanh nghiệp. Hotline 0978.04.0606.",
  locale: "vi_VN",
  language: "vi",
  /** Fallback OG — chưa có ảnh 1200×630 riêng */
  ogImagePath: "/hero-mascot.png",
  phoneDisplay: contactInfo.phone,
  phoneE164: `+84${contactInfo.phone.replace(/\s/g, "").replace(/^0/, "")}`,
  email: contactInfo.email,
  zalo: contactInfo.zalo,
  areasLabel: contactInfo.areas.join(", "),
} as const;

export function getSiteUrl() {
  // TODO: production domain via NEXT_PUBLIC_SITE_URL
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}

export function absoluteUrl(path = "/") {
  const base = getSiteUrl().replace(/\/$/, "");
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
