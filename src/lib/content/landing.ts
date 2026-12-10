import { areas } from "@/lib/content/areas";
import { faqs } from "@/lib/content/faqs";
import { packages } from "@/lib/content/packages";
import { posts } from "@/lib/content/posts";
import { seedImages } from "@/lib/content/promo-images";
import type { Faq, PackageCategory, Post } from "@/lib/content/types";

export const trustPoints = [
  {
    title: "Khảo sát tận nơi",
    description: "Kiểm tra phủ sóng Viettel Fiber theo địa chỉ lắp đặt.",
  },
  {
    title: "Báo giá trước khi thi công",
    description: "Thống nhất hạng mục và chi phí phát sinh trước khi làm.",
  },
  {
    title: "Hỗ trợ cài đặt",
    description: "Hướng dẫn dùng dịch vụ sau khi lắp xong.",
  },
] as const;

/** Chỉ copy nghiệp vụ an toàn - không bịa số liệu / đánh giá khách hàng. */
export const whyUsPoints = [
  {
    title: "Lắp theo lịch đã hẹn",
    description:
      "Đặt lịch sau khảo sát; khung giờ cụ thể do tư vấn viên xác nhận.",
  },
  {
    title: "Hỗ trợ sau lắp đặt",
    description:
      "Liên hệ số tư vấn viên trên website khi cần kiểm tra hoặc hướng dẫn.",
  },
  {
    title: "Hợp đồng và hóa đơn rõ ràng",
    description:
      "Điều kiện gói, cam kết và chi phí phát sinh được trao đổi trước khi thi công.",
  },
  {
    title: "Phản hồi từ khách hàng",
    // TODO: thay bằng trích dẫn / số liệu phản hồi thật khi có
    description:
      "[TODO: thêm phản hồi khách hàng thật - không tự bịa đánh giá]",
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Tiếp nhận",
    description: "Gọi, Zalo hoặc gửi form với địa chỉ cần lắp.",
  },
  {
    step: "02",
    title: "Khảo sát hạ tầng",
    description: "Kiểm tra phủ sóng Viettel Fiber tại địa chỉ đăng ký.",
  },
  {
    step: "03",
    title: "Báo giá & hợp đồng",
    description: "Chốt gói và các khoản phát sinh (nếu có) trước khi thi công.",
  },
  {
    step: "04",
    title: "Lắp đặt & nghiệm thu",
    description: "Thi công theo lịch hẹn, kiểm tra tín hiệu và hướng dẫn sử dụng.",
  },
] as const;

export type HomeServiceTile = {
  href: string;
  category: PackageCategory;
  label: string;
  blurb: string;
  bullets: string[];
  image: string;
  alt: string;
};

export const homeServiceTiles: HomeServiceTile[] = [
  {
    href: "/internet",
    category: "internet",
    label: "Internet",
    blurb: "Fiber Wi‑Fi 6 / 7 cho nhà ở và doanh nghiệp.",
    bullets: ["Tốc độ theo từng gói", "Lắp tận nơi", "Có combo truyền hình"],
    image: seedImages.wifiLanding,
    alt: "Modem Wi‑Fi 6 Viettel cho Internet Fiber",
  },
  {
    href: "/truyen-hinh",
    category: "truyen-hinh",
    label: "Truyền hình",
    blurb: "Kênh giải trí, thể thao trên TV360 - có combo Internet.",
    bullets: ["App hoặc Box", "Combo Fiber", "Xem theo nhu cầu gia đình"],
    image: seedImages.tv360SmartTv,
    alt: "Truyền hình số TV360 Viettel",
  },
  {
    href: "/camera",
    category: "camera",
    label: "Camera",
    blurb: "Giám sát Full HD, xem từ điện thoại, lưu Cloud theo gói.",
    bullets: [
      "Cloud 7 / 15 / 30 ngày",
      "Khảo sát vị trí",
      "Báo giá trước khi lắp",
    ],
    image: seedImages.cameraLanding,
    alt: "Camera giám sát Viettel trong nhà",
  },
];

function priceToNumber(price: string): number {
  const digits = price.replace(/[^\d]/g, "");
  return digits ? Number(digits) : Number.POSITIVE_INFINITY;
}

/** Giá “từ …” lấy từ gói rẻ nhất trong category (dữ liệu packages). */
export function getCategoryStartingPrice(category: PackageCategory): string {
  const items = packages.filter((item) => item.category === category);
  if (items.length === 0) return "[TODO: giá từ …]";
  const cheapest = [...items].sort(
    (a, b) => priceToNumber(a.price) - priceToNumber(b.price)
  )[0];
  return cheapest.price.replace(/\/tháng$/i, "").trim();
}

/** Ẩn ưu đãi đã kết thúc khỏi trang chủ. */
export function getActiveHomePosts(limit = 3): Post[] {
  return posts
    .filter((post) => !post.title.startsWith("[Đã kết thúc]"))
    .slice(0, limit);
}

/** FAQ trang chủ: ưu tiên chung + lắp đặt, tối đa 7. */
export function getHomeFaqs(limit = 7): Faq[] {
  const preferred = [
    ...faqs.filter((f) => f.category === "chung"),
    ...faqs.filter((f) => f.category === "lap-dat"),
    ...faqs.filter((f) => f.category === "internet"),
  ];
  const seen = new Set<string>();
  const unique: Faq[] = [];
  for (const faq of preferred) {
    if (seen.has(faq.id)) continue;
    seen.add(faq.id);
    unique.push(faq);
    if (unique.length >= limit) break;
  }
  return unique;
}

export type RegionId = "mien-bac" | "mien-trung" | "mien-nam";

export type RegionProvince = {
  name: string;
  slug: string;
  href: string;
};

export type VietnamRegion = {
  id: RegionId;
  name: string;
  summary: string;
  provinces: RegionProvince[];
};

function toProvinceSlug(name: string) {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function buildProvinces(names: string[]): RegionProvince[] {
  return names.map((name) => {
    const slug = toProvinceSlug(name);
    const href = `/lien-he?khu-vuc=${encodeURIComponent(name)}`;
    return { name, slug, href };
  });
}

export const vietnamRegions: VietnamRegion[] = [
  {
    id: "mien-bac",
    name: "Miền Bắc",
    summary: "Hà Nội, Hải Phòng, Quảng Ninh và các tỉnh phía Bắc",
    provinces: buildProvinces([
      "Hà Nội",
      "Hải Phòng",
      "Quảng Ninh",
      "Bắc Ninh",
      "Bắc Giang",
      "Hải Dương",
      "Hưng Yên",
      "Vĩnh Phúc",
      "Thái Nguyên",
      "Phú Thọ",
      "Nam Định",
      "Thái Bình",
      "Ninh Bình",
      "Hà Nam",
      "Hòa Bình",
      "Sơn La",
      "Điện Biên",
      "Lai Châu",
      "Lào Cai",
      "Yên Bái",
      "Tuyên Quang",
      "Hà Giang",
      "Cao Bằng",
      "Bắc Kạn",
      "Lạng Sơn",
    ]),
  },
  {
    id: "mien-trung",
    name: "Miền Trung",
    summary: "Đà Nẵng, Huế, Thanh Hóa, Nghệ An, Khánh Hòa và Tây Nguyên",
    provinces: buildProvinces([
      "Đà Nẵng",
      "Thừa Thiên Huế",
      "Thanh Hóa",
      "Nghệ An",
      "Hà Tĩnh",
      "Quảng Bình",
      "Quảng Trị",
      "Quảng Nam",
      "Quảng Ngãi",
      "Bình Định",
      "Phú Yên",
      "Khánh Hòa",
      "Ninh Thuận",
      "Bình Thuận",
      "Kon Tum",
      "Gia Lai",
      "Đắk Lắk",
      "Đắk Nông",
      "Lâm Đồng",
    ]),
  },
  {
    id: "mien-nam",
    name: "Miền Nam",
    summary: "TP. Hồ Chí Minh, Cần Thơ, Bình Dương, Đồng Nai và miền Tây",
    provinces: buildProvinces([
      "TP. Hồ Chí Minh",
      "Cần Thơ",
      "Bình Dương",
      "Đồng Nai",
      "Bà Rịa – Vũng Tàu",
      "Tây Ninh",
      "Bình Phước",
      "Long An",
      "Tiền Giang",
      "Bến Tre",
      "Trà Vinh",
      "Vĩnh Long",
      "Đồng Tháp",
      "An Giang",
      "Kiên Giang",
      "Hậu Giang",
      "Sóc Trăng",
      "Bạc Liêu",
      "Cà Mau",
    ]),
  },
];

/** Hub phủ sóng trên trang chủ - nhận đăng ký toàn quốc, kiểm tra theo địa chỉ. */
export const homeCoverageHubs = [
  {
    name: "Hà Nội",
    region: "Miền Bắc",
    href: "/lien-he?kv=ha-noi",
  },
  {
    name: "Hải Phòng",
    region: "Miền Bắc",
    href: "/lien-he?kv=hai-phong",
  },
  {
    name: "Đà Nẵng",
    region: "Miền Trung",
    href: "/lien-he?kv=da-nang",
  },
  {
    name: "TP. Hồ Chí Minh",
    region: "Miền Nam",
    href: "/khu-vuc",
  },
  {
    name: "Cần Thơ",
    region: "Miền Nam",
    href: "/lien-he?kv=can-tho",
  },
  {
    name: "Tỉnh / thành khác",
    region: "Toàn quốc",
    href: "/lien-he",
  },
] as const;

export function getHomeAreas() {
  return areas;
}
