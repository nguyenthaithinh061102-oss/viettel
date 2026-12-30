"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SimplePageHero } from "@/components/site/simple-page-hero";
import { Badge } from "@/components/ui/badge";
import { postCategoryHref } from "@/lib/content/post-categories";
import { defaultPostCategory, postCategoryLabel, type Post } from "@/lib/content/types";
import { looksLikeHtml, postTableClass, sanitizePostHtml } from "@/lib/post-body";
import { postSlugMatches } from "@/lib/post-href";
import type { SitePost } from "@/lib/site-posts";

type PostArticleProps = {
  slug: string;
  fallback?: Post | null;
};

export function PostArticle({ slug, fallback = null }: PostArticleProps) {
  const [live, setLive] = useState<SitePost | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    let mounted = true;
    void import("@/lib/site-posts").then(({ fetchPublishedPosts }) => {
      fetchPublishedPosts().then(({ data, error }) => {
        if (!mounted) return;
        if (!error && data) {
          const row =
            (data as SitePost[]).find(
              (post) => post.id === slug || postSlugMatches(post.slug, slug)
            ) ?? null;
          setLive(row);
        }
        setChecked(true);
      });
    });
    return () => {
      mounted = false;
    };
  }, [slug]);

  const title = live?.title || fallback?.title;

  useEffect(() => {
    if (title) document.title = `${title} | Viettel`;
  }, [title]);

  if (!checked && !fallback) {
    return <p className="px-4 py-14 text-sm text-muted-foreground">Đang mở bài viết…</p>;
  }

  if (!title) {
    return (
      <section className="py-14">
        <p className="mx-auto max-w-6xl px-4 text-sm text-muted-foreground">
          Không tìm thấy bài viết.
        </p>
      </section>
    );
  }

  const excerpt = live?.excerpt || fallback?.excerpt || "";
  const imageUrl = live?.image_url || fallback?.imageUrl;
  const category = live?.category || fallback?.category || defaultPostCategory;
  const date = live?.created_at || fallback?.date || "";
  const content = live?.content ?? fallback?.body.join("\n\n") ?? "";
  const html = looksLikeHtml(content);

  return (
    <>
      <SimplePageHero
        title={title}
        description={excerpt}
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Tin tức", href: "/tin-tuc" },
          { label: postCategoryLabel[category], href: postCategoryHref(category) },
          { label: title },
        ]}
      />
      <article className="py-14">
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
          {imageUrl ? (
            <div className="mb-8 overflow-hidden rounded-xl bg-[#fff7f8] ring-1 ring-[#ee0033]/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imageUrl} alt={title} width={1200} height={675} loading="lazy" className="aspect-[1200/675] w-full object-cover" />
            </div>
          ) : null}
          <div className="mb-6 flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{postCategoryLabel[category]}</Badge>
            {date ? (
              <time className="text-sm text-muted-foreground">
                {new Date(date).toLocaleDateString("vi-VN")}
              </time>
            ) : null}
          </div>
          {html ? (
            <div
              className={`text-base leading-relaxed text-foreground/90 [&_a]:underline [&_h2]:mt-6 [&_h2]:text-2xl [&_h2]:font-semibold [&_img]:my-4 [&_img]:max-w-full [&_li]:ml-5 [&_ol]:list-decimal [&_p]:mb-4 [&_ul]:list-disc ${postTableClass}`}
              dangerouslySetInnerHTML={{ __html: sanitizePostHtml(content) }}
            />
          ) : (
            <div className="space-y-4 text-base leading-relaxed text-foreground/90">
              {content
                .split(/\n\s*\n/)
                .map((paragraph) => paragraph.trim())
                .filter(Boolean)
                .map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
            </div>
          )}
          <p className="mt-8 text-sm">
            <Link href="/tin-tuc" className="underline underline-offset-4">
              ← Quay lại tin tức
            </Link>
          </p>
        </div>
      </article>
    </>
  );
}
