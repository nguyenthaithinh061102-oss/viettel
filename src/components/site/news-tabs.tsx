"use client";

import { useEffect, useState } from "react";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { PostCard } from "@/components/site/post-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Faq, Post } from "@/lib/content";
import { fetchPublishedPosts, type SitePost } from "@/lib/site-posts";

type NewsTabsProps = {
  posts: Post[];
  faqs: Faq[];
};

function toPost(row: SitePost): Post {
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt || row.content.slice(0, 140),
    category: "tu-van",
    date: row.created_at,
    body: row.content.split(/\n+/),
  };
}

export function NewsTabs({ posts, faqs }: NewsTabsProps) {
  const [livePosts, setLivePosts] = useState<Post[]>([]);

  useEffect(() => {
    let mounted = true;
    fetchPublishedPosts().then(({ data }) => {
      if (!mounted || !data) return;
      setLivePosts((data as SitePost[]).map(toPost));
    });
    return () => {
      mounted = false;
    };
  }, []);

  const allPosts = [...livePosts, ...posts];

  return (
    <Tabs defaultValue="posts">
      <TabsList>
        <TabsTrigger value="posts">Bài viết</TabsTrigger>
        <TabsTrigger value="faq">Hỏi đáp</TabsTrigger>
      </TabsList>
      <TabsContent value="posts" className="mt-6">
        {allPosts.length === 0 ? (
          <p className="rounded-xl border p-4 text-sm text-muted-foreground">
            Chưa có bài viết.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {allPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </TabsContent>
      <TabsContent value="faq" className="mt-6">
        <FaqAccordion items={faqs} />
      </TabsContent>
    </Tabs>
  );
}
