import type { PackageCategory, ServicePackage } from "@/lib/content/types";

export function categoryBasePath(category: PackageCategory): string {
  if (category === "truyen-hinh") return "/truyen-hinh";
  if (category === "camera") return "/camera";
  return "/internet";
}

export function categoryLabel(category: PackageCategory): string {
  if (category === "truyen-hinh") return "Truyền hình";
  if (category === "camera") return "Camera";
  return "Internet";
}

/** Public detail URL: /internet/netvt2-t, /truyen-hinh/..., /camera/... */
export function packageDetailPath(
  item: Pick<ServicePackage, "slug" | "category">
): string {
  return `${categoryBasePath(item.category)}/${item.slug}`;
}

export function packagePreviewPath(
  item: Pick<ServicePackage, "slug" | "category">
): string {
  return `${categoryBasePath(item.category)}/xem?slug=${encodeURIComponent(item.slug)}`;
}
