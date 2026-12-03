import { getPostBySlug } from "@/lib/content";

/** Built-in articles have a static page. Posts created in admin use the fixed xem page. */
export function articleHref(slug: string) {
  if (getPostBySlug(slug)) return `/tin-tuc/${slug}`;
  return `/tin-tuc/xem?slug=${encodeURIComponent(slug)}`;
}
