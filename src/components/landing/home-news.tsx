"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BlurFade } from "@/components/landing/blur-fade";
import { PostCard } from "@/components/site/post-card";
import { Button } from "@/components/ui/button";
import type { Post } from "@/lib/content";
import { fetchPublishedPosts, sitePostAsCard, type SitePost } from "@/lib/site-posts";

export function HomeNews() {
  const [livePosts, setLivePosts] = useState<Post[]>([]);

  useEffect(() => {
    let mounted = true;
    fetchPublishedPosts().then(({ data, error }) => {
      if (!mounted || error || !data) return;
      setLivePosts((data as SitePost[]).map(sitePostAsCard).slice(0, 4));
    });
    return () => {
      mounted = false;
    };
  }, []);

  if (livePosts.length === 0) return null;

  return (
    <section className="border-t py-14 sm:py-16">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <BlurFade>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Tin tức mới nhất
              </h2>
              <p className="mt-2 text-muted-foreground">
                Tư vấn chọn gói, hướng dẫn sử dụng và ưu đãi lắp mới.
              </p>
            </div>
            <Button
              nativeButton={false}
              render={<Link href="/tin-tuc" />}
              variant="outline"
            >
              Xem tất cả
            </Button>
          </div>
        </BlurFade>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {livePosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
