import { contactInfo } from "@/lib/content/contact";

/**
 * Site-wide SEO defaults.
 * TODO: đặt NEXT_PUBLIC_SITE_URL = domain production (hiện .env.local đang localhost).
 */
export const siteConfig = {
  name: "Viettel địa bàn",
  titleDefault: "Viettel — Internet, Truyền hình, Camera",
  titleTemplate: "%s | Viettel",
  description:
    "Tư vấn lắp đặt Internet Fiber Viettel, Truyền hình và Camera theo địa bàn. Bảng giá Wi-Fi 6, Wi-Fi 7, gói doanh nghiệp. Hotline 0979.243.365.",
  locale: "vi_VN",
  language: "vi",
  /** Public OG — đăng ký Internet / Truyền hình / Camera */
  ogImagePath: "/og-default.jpg",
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
