import { contactInfo } from "@/lib/content/contact";

/**
 * Site-wide SEO defaults.
 * Production: set NEXT_PUBLIC_SITE_URL=https://www.lapdatwifiviettelgiare.com on Vercel, then Redeploy.
 */
export const siteConfig = {
  name: "Lắp đặt Viettel địa bàn",
  titleDefault:
    "Lắp mạng Viettel - Internet, Truyền hình, Camera toàn quốc",
  titleTemplate: "%s | Lắp đặt Viettel địa bàn",
  description:
    "Tư vấn lắp đặt Internet Fiber Viettel, Truyền hình và Camera trên toàn quốc. Gửi địa chỉ để kiểm tra phủ sóng. Số tư vấn viên: 0979.243.365.",
  locale: "vi_VN",
  language: "vi",
  /** Public OG - đăng ký Internet / Truyền hình / Camera */
  ogImagePath: "/og-default.jpg",
  phoneDisplay: contactInfo.phone,
  phoneE164: `+84${contactInfo.phone.replace(/\s/g, "").replace(/^0/, "")}`,
  email: contactInfo.email,
  zalo: contactInfo.zalo,
  areasLabel: "Việt Nam",
  legalNote:
    "Website của đơn vị tư vấn / đại lý lắp đặt Viettel theo địa bàn, không phải trang chính thức của Viettel Group.",
} as const;

export function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  // Avoid falling back to *.vercel.app for canonical/OG in production builds.
  if (process.env.NODE_ENV === "production") {
    return "https://www.lapdatwifiviettelgiare.com";
  }
  return "http://localhost:3000";
}

export function absoluteUrl(path = "/") {
  const base = getSiteUrl().replace(/\/$/, "");
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
