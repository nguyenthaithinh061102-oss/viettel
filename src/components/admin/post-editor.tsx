"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  createSitePost,
  fetchAllPosts,
  sitePostErrorMessage,
  type SitePost,
} from "@/lib/site-posts";

export function PostEditor() {
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [rows, setRows] = useState<SitePost[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function load() {
    const { data, error: fetchError } = await fetchAllPosts();
    if (fetchError) {
      setError(sitePostErrorMessage(fetchError));
      setRows([]);
      return;
    }
    setError(null);
    setRows((data ?? []) as SitePost[]);
  }

  useEffect(() => {
    let mounted = true;
    fetchAllPosts().then(({ data, error: fetchError }) => {
      if (!mounted) return;
      if (fetchError) {
        setError(sitePostErrorMessage(fetchError));
      } else {
        setRows((data ?? []) as SitePost[]);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) {
      setError("Nhập tiêu đề bài viết.");
      return;
    }
    setSaving(true);
    setError(null);
    const { error: saveError } = await createSitePost({
      title: title.trim(),
      excerpt: excerpt.trim(),
      content: content.trim(),
    });
    setSaving(false);
    if (saveError) {
      setError(sitePostErrorMessage(saveError));
      return;
    }
    setTitle("");
    setExcerpt("");
    setContent("");
    await load();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Tin tức</h1>
          <p className="text-sm text-muted-foreground">
            Bài mới được lưu vào database và hiện ở mục Tin tức trên web.
          </p>
        </div>
        <Button render={<Link href="/tin-tuc" />} variant="outline">
          Xem trên web
        </Button>
      </div>

      <form onSubmit={onSubmit} className="space-y-4 rounded-xl border p-4">
        <div className="space-y-2">
          <Label htmlFor="post-title">Tiêu đề</Label>
          <Input
            id="post-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="post-excerpt">Mô tả ngắn</Label>
          <Input
            id="post-excerpt"
            value={excerpt}
            onChange={(event) => setExcerpt(event.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="post-content">Nội dung</Label>
          <Textarea
            id="post-content"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            className="min-h-32"
          />
        </div>
        {error ? <p className="text-sm text-destructive">{error}</p> : null}
        <Button
          type="submit"
          disabled={saving}
          className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
        >
          {saving ? "Đang lưu…" : "Đăng bài"}
        </Button>
      </form>

      <div className="space-y-2">
        {rows.map((post) => (
          <Link
            key={post.id}
            href={`/tin-tuc/xem?slug=${post.slug}`}
            className="block rounded-xl border px-4 py-3 hover:bg-muted/50"
          >
            <div className="font-medium">{post.title}</div>
            <div className="text-sm text-muted-foreground">
              {post.excerpt || "Đã đăng"}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
