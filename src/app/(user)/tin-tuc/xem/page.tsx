"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { PageHero } from "@/components/site/page-hero";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

type Article = {
  title: string;
  excerpt: string;
  content: string;
};

function ArticleView() {
  const slug = useSearchParams().get("slug") ?? "";
  const [article, setArticle] = useState<Article | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    if (!slug) {
      setMissing(true);
      return;
    }

    let mounted = true;
    const supabase = createSupabaseBrowserClient();
    supabase
      .from("site_posts")
      .select("title, excerpt, content")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle()
      .then(({ data }) => {
        if (!mounted) return;
        if (!data) {
          setMissing(true);
          return;
        }
        setArticle(data);
      });

    return () => {
      mounted = false;
    };
  }, [slug]);

  if (missing) {
    return (
      <section className="py-14">
        <p className="mx-auto max-w-6xl px-4 text-sm text-muted-foreground">
          Không tìm thấy bài viết.
        </p>
      </section>
    );
  }

  if (!article) return null;

  return (
    <>
      <PageHero
        title={article.title}
        description={article.excerpt}
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Tin tức", href: "/tin-tuc" },
          { label: article.title },
        ]}
      />
      <article className="py-14">
        <div className="mx-auto w-full max-w-3xl space-y-4 px-4 text-base leading-relaxed sm:px-6">
          {article.content.split(/\n+/).map((paragraph, index) => (
            <p key={`${index}-${paragraph}`}>{paragraph}</p>
          ))}
          <p className="pt-4 text-sm">
            <Link href="/tin-tuc" className="underline underline-offset-4">
              Quay lại tin tức
            </Link>
          </p>
        </div>
      </article>
    </>
  );
}

export default function ArticlePage() {
  return (
    <Suspense>
      <ArticleView />
    </Suspense>
  );
}
