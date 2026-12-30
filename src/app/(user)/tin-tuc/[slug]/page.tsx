import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { ContactCta } from "@/components/site/contact-cta";
import { NewsPosts } from "@/components/site/news-posts";
import { SimplePageHero } from "@/components/site/simple-page-hero";
import { Badge } from "@/components/ui/badge";
import { getPostBySlug, posts } from "@/lib/content";
import {
  isPostCategory,
  postCategories,
  postCategoryHref,
} from "@/lib/content/post-categories";
import { postCategoryLabel, type PostCategory } from "@/lib/content/types";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  buildMetadata,
} from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return [...postCategories, ...posts].map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = postCategories.find((item) => item.slug === slug);
  if (category) {
    return buildMetadata({
      title: category.label,
      description: category.description,
      path: category.href,
    });
  }
  const post = getPostBySlug(slug);
  if (!post) return { title: "Tin tức" };
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/tin-tuc/${post.slug}`,
    type: "article",
    publishedTime: post.date,
  });
}

export default async function PostDetailPage({ params }: PageProps) {
  const { slug } = await params;
  if (isPostCategory(slug)) return <CategoryPage slug={slug} />;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <JsonLd
        data={[
          articleJsonLd(post),
          breadcrumbJsonLd([
            { name: "Trang chủ", path: "/" },
            { name: "Tin tức", path: "/tin-tuc" },
            {
              name: postCategoryLabel[post.category],
              path: postCategoryHref(post.category),
            },
            { name: post.title, path: `/tin-tuc/${post.slug}` },
          ]),
        ]}
      />
      <SimplePageHero
        title={post.title}
        description={post.excerpt}
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Tin tức", href: "/tin-tuc" },
          {
            label: postCategoryLabel[post.category],
            href: postCategoryHref(post.category),
          },
          { label: post.title },
        ]}
      />
      <article className="py-14">
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
          {post.imageUrl ? (
            <div className="mb-8 overflow-hidden rounded-xl bg-[#fff7f8] ring-1 ring-[#ee0033]/10">
              {/* eslint-disable-next-line @next/next/no-img-element -- content imageUrl may be static or remote */}
              <img
                src={post.imageUrl}
                alt={post.title}
                width={1200}
                height={675}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          ) : null}
          <div className="mb-6 flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{postCategoryLabel[post.category]}</Badge>
            <time className="text-sm text-muted-foreground">
              {new Date(post.date).toLocaleDateString("vi-VN")}
            </time>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-foreground/90">
            {post.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-8 text-sm">
            <Link href="/tin-tuc" className="underline underline-offset-4">
              ← Quay lại tin tức
            </Link>
          </p>
        </div>
      </article>
      <ContactCta />
    </>
  );
}

function CategoryPage({ slug }: { slug: PostCategory }) {
  const category = postCategories.find((item) => item.slug === slug);
  if (!category) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Trang chủ", path: "/" },
          { name: "Tin tức", path: "/tin-tuc" },
          { name: category.label, path: category.href },
        ])}
      />
      <SimplePageHero
        title={category.label}
        description={category.description}
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Tin tức", href: "/tin-tuc" },
          { label: category.label },
        ]}
      />
      <section className="py-14">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <NewsPosts posts={posts} category={slug} />
        </div>
      </section>
      <ContactCta />
    </>
  );
}
