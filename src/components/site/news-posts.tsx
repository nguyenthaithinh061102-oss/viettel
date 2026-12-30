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

const sectionSize = 4;
const pageSize = 10;

type NewsPostsProps = {
  /** Built-in posts, shown until the posts from admin arrive. */
  posts: Post[];
  category?: PostCategory;
};

export function NewsPosts({ posts, category }: NewsPostsProps) {
  const live = usePublicPosts();
  const items = live && live.length > 0 ? live : posts;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[17rem_minmax(0,1fr)]">
      <NewsCategoryMenu active={category} />
      {category ? (
        <CategoryPosts
          key={category}
          posts={items.filter((post) => post.category === category)}
        />
      ) : (
        <CategorySections posts={items} />
      )}
    </div>
  );
}

function CategorySections({ posts }: { posts: Post[] }) {
  const sections = postCategories
    .map((item) => ({
      ...item,
      posts: posts.filter((post) => post.category === item.slug),
    }))
    .filter((item) => item.posts.length > 0);

  return (
    <div className="min-w-0 space-y-10">
      {sections.map((section, index) => (
        <section key={section.slug} aria-labelledby={`muc-${section.slug}`}>
          <div className="mb-4 flex items-end justify-between gap-4 border-b-2 border-brand pb-2">
            <h2
              id={`muc-${section.slug}`}
              className="text-lg leading-snug font-bold text-ink sm:text-xl"
            >
              <Link href={section.href} className="hover:text-brand">
                {section.label}
              </Link>
            </h2>
            <Link
              href={section.href}
              aria-label={`Xem tất cả bài ${section.label}`}
              className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand hover:underline"
            >
              Xem tất cả
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {section.posts.slice(0, sectionSize).map((post, position) => (
              <PostCard
                key={post.slug}
                post={post}
                priority={index === 0 && position < 2}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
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
