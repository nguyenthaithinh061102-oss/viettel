import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PostCard } from "@/components/site/post-card";
import { Button } from "@/components/ui/button";
import type { Post } from "@/lib/content";

type PromoPostsSectionProps = {
  posts: Post[];
  description?: string;
};

export function PromoPostsSection({
  posts,
  description = "Bài viết khuyến mãi và chương trình lắp mới đang áp dụng.",
}: PromoPostsSectionProps) {
  if (posts.length === 0) return null;

  return (
    <section className="border-t border-[#ee0033]/10 bg-white py-10 sm:py-12">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-6">
          <div>
            <h2 className="flex items-center gap-3 text-xl font-bold tracking-tight text-[#111] sm:text-2xl">
              <span
                aria-hidden
                className="h-6 w-1 shrink-0 rounded-full bg-[#ee0033]"
              />
              Ưu đãi
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#666] sm:text-base">
              {description}
            </p>
          </div>
          <Button
            nativeButton={false}
            render={<Link href="/tin-tuc" />}
            variant="outline"
            className="shrink-0 border-[#ee0033]/25 text-[#333] hover:border-[#ee0033]/45 hover:bg-[#fff7f8] hover:text-[#ee0033] max-md:h-9 max-md:min-h-9 max-md:px-3 max-md:text-sm"
          >
            Xem tất cả
            <ArrowRight className="size-4" />
          </Button>
        </div>
        <div className="phone-h-scroll grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
