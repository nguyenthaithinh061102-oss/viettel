"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NewsCategoryMenu } from "@/components/site/news-category-menu";
import {
  usePublicPosts,
  usePublicPostsReady,
} from "@/components/site/package-edits-provider";
import { PostCard } from "@/components/site/post-card";
import { Button } from "@/components/ui/button";
import type { Post } from "@/lib/content";
import { postCategories } from "@/lib/content/post-categories";
import type { PostCategory } from "@/lib/content/types";
import { articleHref } from "@/lib/post-href";
import { cn } from "@/lib/utils";

const smallPosts = 3;
const pageSize = 10;

type NewsPostsProps = {
  /** Built-in posts, shown until the posts from admin arrive. */
  posts: Post[];
  category?: PostCategory;
};

export function NewsPosts({ posts, category }: NewsPostsProps) {
  const live = usePublicPosts();
  const items = live && live.length > 0 ? live : posts;

  if (!category) return <CategoryBlocks posts={items} />;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[17rem_minmax(0,1fr)]">
      <NewsCategoryMenu active={category} />
      <CategoryPosts
        key={category}
        posts={items.filter((post) => post.category === category)}
      />
    </div>
  );
}

/** One block per category: a lead post, then a few smaller ones. */
function CategoryBlocks({ posts }: { posts: Post[] }) {
  return (
    <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
      {postCategories.map((item) => (
        <CategoryBlock
          key={item.slug}
          label={item.label}
          href={item.href}
          posts={posts.filter((post) => post.category === item.slug)}
        />
      ))}
    </div>
  );
}

type CategoryBlockProps = { label: string; href: string; posts: Post[] };

function CategoryBlock({ label, href, posts }: CategoryBlockProps) {
  const [lead, ...others] = posts;

  return (
    <section className="min-w-0 rounded-xl border border-line bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-center text-lg leading-snug font-semibold text-balance uppercase">
        <Link href={href} className="text-brand hover:underline">
          {label}
        </Link>
      </h2>
      {lead ? (
        <>
          <Link href={articleHref(lead.slug)} className="group block">
            <PostImage post={lead} className="aspect-[3/2] w-full rounded-lg" />
            <h3 className="mt-3 line-clamp-3 text-base leading-snug font-bold text-ink group-hover:text-brand">
              {lead.title}
            </h3>
          </Link>
          {others.length > 0 ? (
            <ul className="mt-4 space-y-4">
              {others.slice(0, smallPosts).map((post) => (
                <li key={post.slug}>
                  <Link
                    href={articleHref(post.slug)}
                    className="group flex items-start gap-3"
                  >
                    <PostImage
                      post={post}
                      className="aspect-[3/2] w-28 shrink-0 rounded-md"
                    />
                    <h3 className="line-clamp-3 min-w-0 text-sm leading-snug font-medium text-ink group-hover:text-brand">
                      {post.title}
                    </h3>
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
          <Link
            href={href}
            aria-label={`Xem tất cả bài ${label}`}
            className="mt-4 inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-brand hover:underline"
          >
            Xem tất cả
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </>
      ) : (
        <p className="py-4 text-center text-sm text-body">
          Bài viết đang được cập nhật.
        </p>
      )}
    </section>
  );
}

function PostImage({ post, className }: { post: Post; className: string }) {
  if (!post.imageUrl) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- post images may be remote uploads
    <img
      src={post.imageUrl}
      alt=""
      width={480}
      height={320}
      loading="lazy"
      decoding="async"
      className={cn("bg-surface object-cover", className)}
    />
  );
}

function CategoryPosts({ posts }: { posts: Post[] }) {
  const ready = usePublicPostsReady();
  const [visible, setVisible] = useState(pageSize);

  if (posts.length === 0) {
    return (
      <p className="rounded-xl bg-surface p-6 text-sm text-body" role="status">
        {ready
          ? "Chưa có bài viết trong mục này. Mời bạn xem các mục khác."
          : "Đang tải bài viết…"}
      </p>
    );
  }

  return (
    <div className="min-w-0">
      <div className="grid gap-4 md:grid-cols-2">
        {posts.slice(0, visible).map((post, index) => (
          <PostCard key={post.slug} post={post} priority={index < 2} />
        ))}
      </div>
      {posts.length > visible ? (
        <div className="mt-8 text-center">
          <Button
            variant="outline"
            onClick={() => setVisible((value) => value + pageSize)}
          >
            Xem thêm bài viết
          </Button>
        </div>
      ) : null}
    </div>
  );
}
