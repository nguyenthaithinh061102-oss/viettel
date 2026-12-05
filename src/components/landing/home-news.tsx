"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/landing/blur-fade";
import { SectionShell } from "@/components/landing/section-shell";
import { usePublicPosts } from "@/components/site/package-edits-provider";
import { Button } from "@/components/ui/button";
import type { Post } from "@/lib/content";
import { articleHref } from "@/lib/post-href";

const categoryLabel = {
  "tu-van": "Tư vấn",
  "huong-dan": "Hướng dẫn",
  "uu-dai": "Ưu đãi",
} as const;

type HomeNewsProps = {
  posts: Post[];
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("vi-VN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function HomeNews({ posts }: HomeNewsProps) {
  const live = usePublicPosts();
  const [featured, ...rest] = (live && live.length > 0 ? live : posts).slice(0, 3);
  if (!featured) return null;

  return (
    <SectionShell
      id="tin-tuc"
      tone="white"
      title="Tin tức & hướng dẫn"
      description="Cập nhật gói cước, ưu đãi lắp mới và cách dùng dịch vụ."
      actions={
        <Button
          nativeButton={false}
          render={<Link href="/tin-tuc" />}
          variant="outline"
          className="shrink-0 border-line text-ink hover:border-brand/40 hover:bg-brand-soft hover:text-brand"
        >
          Xem tất cả
          <ArrowRight className="size-4" />
        </Button>
      }
    >
      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr] lg:gap-5">
        <BlurFade delay={0.05}>
          <Link
            href={articleHref(featured.slug)}
            className="group relative flex h-full min-h-[240px] flex-col overflow-hidden rounded-2xl border border-line bg-white sm:min-h-[280px]"
          >
            {featured.imageUrl ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featured.imageUrl}
                  alt=""
                  loading="lazy"
                  width={1200}
                  height={675}
                  className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white via-white/70 to-transparent"
                />
              </>
            ) : (
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-br from-surface to-brand-soft"
              />
            )}
            <div className="relative mt-auto flex flex-col p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-2 text-xs text-body">
                <span className="rounded-full bg-brand px-2.5 py-0.5 font-semibold text-white">
                  {categoryLabel[featured.category]}
                </span>
                <span>{formatDate(featured.date)}</span>
              </div>
              <h3 className="mt-3 text-xl font-bold tracking-tight text-ink sm:text-2xl">
                {featured.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-base text-body">
                {featured.excerpt}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                Đọc bài
                <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        </BlurFade>

        <div className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface">
          {rest.map((post, index) => (
            <BlurFade key={post.slug} delay={0.06 * (index + 1)}>
              <Link
                href={articleHref(post.slug)}
                className="group flex gap-3 border-b border-line px-4 py-4 transition last:border-b-0 hover:bg-white sm:gap-4 sm:px-5"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-body">
                    <span className="font-medium text-brand">
                      {categoryLabel[post.category]}
                    </span>
                    <span>·</span>
                    <span>{formatDate(post.date)}</span>
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold leading-snug text-ink transition group-hover:text-brand">
                    {post.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-base text-body sm:text-sm">
                    {post.excerpt}
                  </p>
                </div>
                <ArrowRight className="mt-1 size-4 shrink-0 text-body/60 transition group-hover:translate-x-0.5 group-hover:text-brand" />
              </Link>
            </BlurFade>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
