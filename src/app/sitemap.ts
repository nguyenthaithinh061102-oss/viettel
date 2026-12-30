import type { MetadataRoute } from "next";
import { areas, packages, posts } from "@/lib/content";
import { packageDetailPath } from "@/lib/content/package-paths";
import { postCategories } from "@/lib/content/post-categories";
import { getSiteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();

  const staticRoutes = [
    "",
    "/internet",
    "/truyen-hinh",
    "/camera",
    "/khu-vuc",
    "/tin-tuc",
    "/lien-he",
    "/gioi-thieu",
    "/chinh-sach-bao-mat",
    "/chinh-sach-cookie",
    "/dieu-khoan-su-dung",
    "/chinh-sach-thanh-toan",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));

  const packageRoutes = packages.map((item) => ({
    url: `${base}${packageDetailPath(item)}`,
    lastModified: new Date(),
  }));

  const areaRoutes = areas.map((area) => ({
    url: `${base}/khu-vuc/${area.slug}`,
    lastModified: new Date(),
  }));

  const postCategoryRoutes = postCategories.map((category) => ({
    url: `${base}${category.href}`,
    lastModified: new Date(),
  }));

  const postRoutes = posts.map((post) => ({
    url: `${base}/tin-tuc/${post.slug}`,
    lastModified: new Date(post.date),
  }));

  return [
    ...staticRoutes,
    ...packageRoutes,
    ...areaRoutes,
    ...postCategoryRoutes,
    ...postRoutes,
  ];
}
