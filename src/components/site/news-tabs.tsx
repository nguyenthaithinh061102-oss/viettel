"use client";

import { FaqAccordion } from "@/components/site/faq-accordion";
import { usePublicPosts } from "@/components/site/package-edits-provider";
import { PostCard } from "@/components/site/post-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Faq, Post } from "@/lib/content";

type NewsTabsProps = {
  posts: Post[];
  faqs: Faq[];
};

export function NewsTabs({ posts, faqs }: NewsTabsProps) {
  const live = usePublicPosts();
  const items = live && live.length > 0 ? live : posts;
  return (
    <Tabs defaultValue="posts">
      <TabsList>
        <TabsTrigger value="posts">Bài viết</TabsTrigger>
        <TabsTrigger value="faq">Hỏi đáp</TabsTrigger>
      </TabsList>
      <TabsContent value="posts" className="mt-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {items.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </TabsContent>
      <TabsContent value="faq" className="mt-6">
        <FaqAccordion items={faqs} />
      </TabsContent>
    </Tabs>
  );
}
