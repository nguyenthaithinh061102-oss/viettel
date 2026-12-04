import { getPostBySlug } from "@/lib/content";
import { slugifyTitle } from "@/lib/post-body";

/** Đường dẫn công khai: không dấu, không khoảng trắng. */
export function publicPostSlug(slug: string) {
  const clean = slugifyTitle(slug);
  return clean || slug.trim();
}

export function postSlugMatches(stored: string, requested: string) {
  if (stored === requested) return true;
  return publicPostSlug(stored) === publicPostSlug(requested);
}

/** Built-in articles have a static page. Posts created in admin use the fixed xem page. */
export function articleHref(slug: string) {
  const clean = publicPostSlug(slug);
  if (getPostBySlug(slug) || getPostBySlug(clean)) return `/tin-tuc/${clean}`;
  return `/tin-tuc/xem?slug=${encodeURIComponent(clean)}`;
}
