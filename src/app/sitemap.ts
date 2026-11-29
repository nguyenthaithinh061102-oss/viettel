import type { MetadataRoute } from "next";
import { areas, packages, posts } from "@/lib/content";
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
    "/ai",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));

  const packageRoutes = packages.map((item) => ({
    url: `${base}/goi-cuoc/${item.slug}`,
    lastModified: new Date(),
  }));

  const areaRoutes = areas.map((area) => ({
    url: `${base}/khu-vuc/${area.slug}`,
    lastModified: new Date(),
  }));

  const postRoutes = posts.map((post) => ({
    url: `${base}/tin-tuc/${post.slug}`,
    lastModified: new Date(post.date),
  }));

  return [...staticRoutes, ...packageRoutes, ...areaRoutes, ...postRoutes];
}
