import { contactInfo } from "@/lib/content/contact";

/**
 * Site-wide SEO defaults.
 * Production: set NEXT_PUBLIC_SITE_URL=https://www.lapdatwifiviettelgiare.com on Vercel, then Redeploy.
 */
export const siteConfig = {
  name: "Lắp mạng Viettel",
  titleDefault:
    "Lắp mạng Viettel - Internet, Truyền hình, Camera toàn quốc",
  titleTemplate: "%s | Lắp mạng Viettel",
  description:
    "Tư vấn lắp đặt Internet Fiber Viettel, Truyền hình và Camera trên toàn quốc. Gửi địa chỉ để kiểm tra phủ sóng. Số tư vấn viên: 0978.040.606.",
  locale: "vi_VN",
  language: "vi",
  /** Public OG - đăng ký Internet / Truyền hình / Camera */
  ogImagePath: "/og-default.jpg",
  phoneDisplay: contactInfo.phone,
  phoneE164: `+84${contactInfo.phone.replace(/\s/g, "").replace(/^0/, "")}`,
  email: contactInfo.email,
  zalo: contactInfo.zalo,
  areasLabel: "Việt Nam",
  commitment: {
    title: "Lời cam kết minh bạch",
    paragraphs: [
      "Website này thuộc sở hữu của nhân viên tư vấn dịch vụ trực thuộc Tập đoàn Công nghiệp – Viễn thông Quân đội (Viettel), là kênh đăng ký dịch vụ và hỗ trợ kỹ thuật tận tâm. Mọi hợp đồng của quý khách đều được ký kết trực tiếp với nhà mạng Viettel theo đúng quy định của pháp luật.",
      "Website https://www.lapdatwifiviettelgiare.com/ là kênh tư vấn, bán hàng online của nhân viên Viettel trên toàn quốc, không phải website chính thức của Tập đoàn Viettel. Giá cước và ưu đãi áp dụng theo chính sách hiện hành của Viettel.",
    ],
    items: [
      {
        label: "Đơn vị cung cấp dịch vụ",
        value:
          "Tổng Công ty Viễn thông Viettel (Viettel Telecom) - Chi nhánh Tập đoàn Công nghiệp - Viễn thông Quân đội",
      },
      {
        label: "Chịu trách nhiệm nội dung trên website",
        value: "Chuyên viên tư vấn Nguyễn Thị Thái Hoàng",
      },
    ],
  },
  partnerTagline: "Chuyên viên tư vấn đăng ký dịch vụ Viettel",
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
