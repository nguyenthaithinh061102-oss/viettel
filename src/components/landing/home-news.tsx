import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/landing/blur-fade";
import { SectionShell } from "@/components/landing/section-shell";
import { Button } from "@/components/ui/button";
import type { Post } from "@/lib/content";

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
  const [featured, ...rest] = posts;
  if (!featured) return null;

  return (
    <SectionShell tone="white" band="support">
      <BlurFade>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-7">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-[#0b1220] sm:text-3xl">
              Tin tức & hướng dẫn
            </h2>
            <p className="mt-1 max-w-xl text-sm text-muted-foreground sm:mt-2 sm:text-base">
              Đọc nhanh trước khi đăng ký — chọn gói, dùng Wi‑Fi, ưu đãi lắp mới.
            </p>
          </div>
          <Button
            nativeButton={false}
            render={<Link href="/tin-tuc" />}
            variant="outline"
            className="shrink-0"
          >
            Xem tất cả
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </BlurFade>

      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr] lg:gap-5">
        <BlurFade delay={0.05}>
          <Link
            href={`/tin-tuc/${featured.slug}`}
            className="group relative flex h-full min-h-[240px] flex-col overflow-hidden rounded-2xl bg-[#0b1220] text-white sm:min-h-[280px] sm:rounded-[24px]"
          >
            {featured.imageUrl ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featured.imageUrl}
                  alt=""
                  className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                {/* Bottom gradient blur — same treatment as hero, from bottom */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[85%]"
                  style={{
                    maskImage:
                      "linear-gradient(to top, black 0%, black 50%, transparent 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to top, black 0%, black 50%, transparent 100%)",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={featured.imageUrl}
                    alt=""
                    className="absolute inset-0 size-full scale-125 object-cover blur-xl brightness-75"
                  />
                </div>
              </>
            ) : null}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(11,18,32,0.92) 0%, rgba(11,18,32,0.72) 38%, rgba(11,18,32,0.28) 62%, transparent 82%)",
              }}
            />
            <div className="relative mt-auto flex flex-col p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-2 text-xs text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.7)]">
                <span className="rounded-full bg-[#ee0033] px-2.5 py-0.5 font-semibold text-white">
                  {categoryLabel[featured.category]}
                </span>
                <span>{formatDate(featured.date)}</span>
              </div>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-white [text-shadow:0_2px_28px_rgba(0,0,0,0.7)] sm:text-2xl">
                {featured.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.65)] sm:text-base">
                {featured.excerpt}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#ff8aa3] [text-shadow:0_1px_10px_rgba(0,0,0,0.55)]">
                Đọc bài
                <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        </BlurFade>

        <div className="flex flex-col overflow-hidden rounded-2xl border border-[#0b1220]/10 bg-[#f4f5f7] sm:rounded-[24px]">
          {rest.map((post, index) => (
            <BlurFade key={post.slug} delay={0.06 * (index + 1)}>
              <Link
                href={`/tin-tuc/${post.slug}`}
                className="group flex gap-3 border-b border-[#0b1220]/8 px-4 py-4 transition last:border-b-0 hover:bg-white sm:gap-4 sm:px-5"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span className="font-medium text-[#ee0033]">
                      {categoryLabel[post.category]}
                    </span>
                    <span>·</span>
                    <span>{formatDate(post.date)}</span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-semibold leading-snug text-[#0b1220] transition group-hover:text-[#ee0033] sm:text-base">
                    {post.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-muted-foreground sm:text-sm">
                    {post.excerpt}
                  </p>
                </div>
                <ArrowRight className="mt-1 size-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-[#ee0033]" />
              </Link>
            </BlurFade>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
