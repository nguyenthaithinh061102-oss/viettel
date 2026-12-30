export type PackageCategory = "internet" | "truyen-hinh" | "camera";

export type ComboPrice = {
  app: string;
  box: string;
};

export type InternetPricing = {
  /** Ví dụ: Xã (Ngoại thành) / Toàn quốc */
  areaZone?: string;
  equipment: string;
  /** Giá FTTH đơn lẻ / tháng */
  standalone: string;
  comboEntertainment?: ComboPrice;
  comboPremium?: ComboPrice;
  /** Dynamic IP / Static IP */
  ipType?: string;
  /** Cam kết băng thông quốc tế tối thiểu */
  internationalBandwidth?: string;
  /** Băng thông trong nước (gói DN) */
  domesticBandwidth?: string;
  /** Số thiết bị (gói DN nhỏ) */
  deviceCount?: string;
  /** Nhóm bảng giá: Wi-Fi 6 xã, Wi-Fi 7, DN… */
  series?: string;
};

export type ServicePackage = {
  slug: string;
  category: PackageCategory;
  name: string;
  /** Tên đời thường trên card (fallback = name) */
  displayName?: string;
  /** Giá hiển thị chính (thường = đơn lẻ) */
  price: string;
  priceNote?: string;
  /** Internet: tốc độ; TV: số kênh; Camera: số mắt */
  headline: string;
  installFee: string;
  promo?: string;
  features: string[];
  conditions: string[];
  highlight?: boolean;
  description: string;
  /** Chi tiết bảng giá Internet (nếu có) */
  internetPricing?: InternetPricing;
  imageUrl?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type Area = {
  slug: string;
  name: string;
  district: string;
  wards: string[];
  intro: string;
  seoTitle: string;
  seoDescription: string;
};

export const postCategoryLabel = {
  "sim-so-va-goi-cuoc-di-dong": "Sim số và gói cước di động",
  "phuong-xa-sap-nhap-moi-mien-nam": "Phường xã sáp nhập mới miền Nam",
  "khuyen-mai-viettel-toan-quoc": "Khuyến mãi Viettel toàn quốc",
  "khuyen-mai-wifi-viettel-quan-huyen-cu": "Khuyến mãi WiFi Viettel quận huyện cũ",
  "tin-tuc-viettel": "Tin tức Viettel",
} as const;

export type PostCategory = keyof typeof postCategoryLabel;

export const defaultPostCategory: PostCategory = "tin-tuc-viettel";

/** Slugs still stored on older posts, mapped when read. */
const legacyPostCategory = new Map<string, PostCategory>([
  ["uu-dai", "khuyen-mai-viettel-toan-quoc"],
  ["update", "khuyen-mai-viettel-toan-quoc"],
]);

export function asPostCategory(value: string | null | undefined): PostCategory {
  if (!value) return defaultPostCategory;
  if (Object.hasOwn(postCategoryLabel, value)) return value as PostCategory;
  return legacyPostCategory.get(value) ?? defaultPostCategory;
}

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: PostCategory;
  date: string;
  body: string[];
  imageUrl?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type FaqCategory = "chung" | "internet" | "tv" | "camera" | "lap-dat";

export type Faq = {
  id: string;
  question: string;
  answer: string;
  category: FaqCategory;
};

export type ContactInfo = {
  name: string;
  role: string;
  phone: string;
  zalo: string;
  email: string;
  areas: string[];
  intro: string;
};

export type InstallPromo = {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  content?: string;
};

/** Dòng ưu đãi / ghi chú lắp đặt theo bảng flyer */
export type InstallPromoLine =
  | "wifi6"
  | "wifi7"
  | "business"
  | "tv"
  | "camera"
  | "smoke";
