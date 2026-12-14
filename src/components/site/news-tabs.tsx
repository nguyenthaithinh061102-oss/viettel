"use client";

import { useState } from "react";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { usePublicPosts } from "@/components/site/package-edits-provider";
import { PostCard } from "@/components/site/post-card";
import type { Faq, Post } from "@/lib/content";
import { cn } from "@/lib/utils";

type NewsTabsProps = {
  posts: Post[];
  faqs: Faq[];
};

/** Lightweight tabs — no @base-ui/tabs on first paint path. */
export function NewsTabs({ posts, faqs }: NewsTabsProps) {
  const live = usePublicPosts();
  const items = live && live.length > 0 ? live : posts;
  const [tab, setTab] = useState<"posts" | "faq">("posts");

  return (
    <div>
      <div
        role="tablist"
        aria-label="Tin tức và hỏi đáp"
        className="inline-flex rounded-lg bg-muted p-[3px]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === "posts"}
          className={cn(
            "min-h-8 rounded-md px-3 text-sm font-medium transition",
            tab === "posts"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
          onClick={() => setTab("posts")}
        >
          Bài viết
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "faq"}
          className={cn(
            "min-h-8 rounded-md px-3 text-sm font-medium transition",
            tab === "faq"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
          onClick={() => setTab("faq")}
        >
          Hỏi đáp
        </button>
      </div>

      {tab === "posts" ? (
        <div role="tabpanel" className="mt-6">
          <div className="grid gap-4 md:grid-cols-2">
            {items.map((post, index) => (
              <PostCard key={post.slug} post={post} priority={index < 2} />
            ))}
          </div>
        </div>
      ) : (
        <div role="tabpanel" className="mt-6">
          <FaqAccordion items={faqs} />
        </div>
      )}
    </div>
  );
}
