import { postCategoryLabel, type PostCategory } from "@/lib/content/types";

const descriptions: Record<PostCategory, string> = {
  "sim-so-va-goi-cuoc-di-dong":
    "Thông tin sim số, gói cước di động và cách chọn gói data Viettel phù hợp.",
  "phuong-xa-sap-nhap-moi-mien-nam":
    "Tra cứu phường, xã mới sau sáp nhập tại miền Nam khi đăng ký dịch vụ Viettel.",
  "khuyen-mai-viettel-toan-quoc":
    "Ưu đãi Internet, truyền hình và camera Viettel áp dụng trên toàn quốc.",
  "khuyen-mai-wifi-viettel-quan-huyen-cu":
    "Ưu đãi và giá lắp WiFi Viettel, tra cứu theo tên quận, huyện cũ.",
  "tin-tuc-viettel":
    "Tư vấn chọn gói, hướng dẫn sử dụng WiFi và tin tức dịch vụ Viettel.",
};

export function isPostCategory(value: string): value is PostCategory {
  return Object.hasOwn(postCategoryLabel, value);
}

export function postCategoryHref(category: PostCategory) {
  return `/tin-tuc/${category}`;
}

/** Order used by the news menu and the news page sections. */
export const postCategories = (
  Object.keys(postCategoryLabel) as PostCategory[]
).map((slug) => ({
  slug,
  label: postCategoryLabel[slug],
  description: descriptions[slug],
  href: postCategoryHref(slug),
}));
