import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export type SitePost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  status: "draft" | "published";
  created_at: string;
};

const columns = "id, slug, title, excerpt, content, status, created_at";

export function sitePostErrorMessage(error: { code?: string; message: string }) {
  if (
    error.code === "PGRST205" ||
    error.code === "42P01" ||
    error.code === "42501"
  ) {
    return "Chưa có bảng bài viết. Mở SQL Editor và chạy file supabase/migrations/008_site_posts.sql.";
  }

  return error.message;
}

export async function fetchPublishedPosts() {
  const supabase = createSupabaseBrowserClient();
  return supabase
    .from("site_posts")
    .select(columns)
    .eq("status", "published")
    .order("created_at", { ascending: false });
}

export async function fetchAllPosts() {
  const supabase = createSupabaseBrowserClient();
  return supabase
    .from("site_posts")
    .select(columns)
    .order("created_at", { ascending: false });
}

export async function createSitePost(input: {
  title: string;
  excerpt: string;
  content: string;
}) {
  const supabase = createSupabaseBrowserClient();
  return supabase.from("site_posts").insert({
    slug: `bai-${Date.now().toString(36)}`,
    title: input.title,
    excerpt: input.excerpt,
    content: input.content,
    status: "published",
  });
}
