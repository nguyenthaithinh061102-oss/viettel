"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PostArticle } from "@/components/site/post-article";

function ArticleView() {
  const slug = useSearchParams().get("slug") ?? "";
  if (!slug) {
    return (
      <section className="py-14">
        <p className="mx-auto max-w-6xl px-4 text-sm text-muted-foreground">
          Không tìm thấy bài viết.
        </p>
      </section>
    );
  }
  return <PostArticle slug={slug} />;
}

export default function ArticlePage() {
  return (
    <Suspense>
      <ArticleView />
    </Suspense>
  );
}
