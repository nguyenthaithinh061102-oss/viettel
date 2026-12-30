import {
  asPostCategory,
  defaultPostCategory,
  type Post,
  type PostCategory,
} from "@/lib/content/types";
import { plainDataError } from "@/lib/plain-error";

async function getClient() {
  const { createSupabaseBrowserClient } = await import("@/lib/supabase/client");
  return createSupabaseBrowserClient();
}

export type PostExtras = {
  tags?: string[];
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  canonicalUrl?: string;
  noindex?: boolean;
  slugEn?: string;
  editor?: "markdown" | "rich";
};

export type SitePost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  status: "draft" | "published";
  category: PostCategory;
  image_url: string;
  extras: PostExtras | null;
  author_id: string | null;
  updated_at: string | null;
  created_at: string;
};

type PostMeta = {
  excerpt?: string;
  slug?: string;
  category?: SitePost["category"];
  imageUrl?: string;
  extras?: PostExtras;
};

type PostsRow = {
  id: string;
  title: string | null;
  content: string | null;
  status: string | null;
  author_id: string | null;
  created_at: string;
  updated_at: string | null;
};

const table = "posts";
const columns = "id, title, content, status, author_id, created_at, updated_at";
const metaMarker = "<!--viettel-meta:";

function categoryOf(value: string | undefined): PostCategory {
  return asPostCategory(value);
}

function encodeContent(body: string, meta: PostMeta) {
  return `${metaMarker}${JSON.stringify(meta)}-->\n${body}`;
}

function decodeContent(raw: string) {
  if (!raw.startsWith(metaMarker)) {
    return { body: raw, meta: {} as PostMeta };
  }
  const end = raw.indexOf("-->");
  if (end === -1) return { body: raw, meta: {} as PostMeta };
  try {
    const meta = JSON.parse(raw.slice(metaMarker.length, end)) as PostMeta;
    return { body: raw.slice(end + 3).replace(/^\n/, ""), meta };
  } catch {
    return { body: raw, meta: {} as PostMeta };
  }
}

function mapRow(row: PostsRow): SitePost {
  const decoded = decodeContent(row.content ?? "");
  return {
    id: row.id,
    title: row.title ?? "",
    content: decoded.body,
    excerpt: decoded.meta.excerpt ?? "",
    slug: decoded.meta.slug || row.id,
    category: categoryOf(decoded.meta.category),
    image_url: decoded.meta.imageUrl ?? "",
    extras: decoded.meta.extras ?? {},
    status: row.status === "draft" ? "draft" : "published",
    author_id: row.author_id,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

export function sitePostErrorMessage(error: { code?: string; message: string }) {
  if (error.code === "42501" || error.code === "PGRST301") {
    return "Bạn chưa được phép sửa bài viết.";
  }
  if (error.code === "PGRST205" || error.code === "42P01") {
    return "Danh sách bài viết chưa sẵn sàng. Hãy báo người phụ trách website.";
  }
  return plainDataError(error, "bài viết");
}

async function selectPosts(publishedOnly: boolean) {
  const supabase = await getClient();
  let query = supabase.from(table).select(columns).order("created_at", { ascending: false });
  if (publishedOnly) query = query.eq("status", "published");
  const result = await query;
  if (result.error) return result;
  return { ...result, data: ((result.data ?? []) as PostsRow[]).map(mapRow) };
}

export function sitePostAsCard(row: SitePost): Post {
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt || row.content.slice(0, 140),
    category: row.category,
    date: row.created_at?.slice(0, 10) ?? "",
    body: row.content.split(/\n\n+/).filter(Boolean),
    imageUrl: row.image_url || undefined,
  };
}

export async function fetchPublishedPosts() {
  return selectPosts(true);
}

export async function fetchAllPosts() {
  return selectPosts(false);
}

export async function saveSitePost(input: {
  id?: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: SitePost["category"];
  imageUrl?: string;
  status?: SitePost["status"];
  extras?: PostExtras;
}) {
  const supabase = await getClient();
  const content = encodeContent(input.content, {
    excerpt: input.excerpt,
    slug: input.slug,
    category: input.category,
    imageUrl: input.imageUrl ?? "",
    extras: input.extras,
  });
  const values = {
    title: input.title,
    content,
    status: input.status ?? "published",
    updated_at: new Date().toISOString(),
  };

  if (input.id) {
    const updated = await supabase
      .from(table)
      .update(values)
      .eq("id", input.id)
      .select(columns)
      .single();
    if (updated.error || !updated.data) return updated;
    return { ...updated, data: mapRow(updated.data as PostsRow) };
  }

  const { data: userData } = await supabase.auth.getUser();
  const inserted = await supabase
    .from(table)
    .insert({ ...values, author_id: userData.user?.id ?? null })
    .select(columns)
    .single();
  if (inserted.error || !inserted.data) return inserted;
  return { ...inserted, data: mapRow(inserted.data as PostsRow) };
}

export async function deleteSitePost(id: string) {
  const supabase = await getClient();
  return supabase.from(table).delete().eq("id", id);
}

export async function createSitePost(input: {
  title: string;
  excerpt: string;
  content: string;
}) {
  return saveSitePost({
    slug: `bai-${Date.now().toString(36)}`,
    title: input.title,
    excerpt: input.excerpt,
    content: input.content,
    category: defaultPostCategory,
  });
}
