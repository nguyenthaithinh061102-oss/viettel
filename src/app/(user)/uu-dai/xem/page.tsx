"use client";

import { Suspense, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { usePublicPromos } from "@/components/site/package-edits-provider";
import { SimplePageHero } from "@/components/site/simple-page-hero";
import { findPublicPromo } from "@/components/site/promo-posts-section";
import { Badge } from "@/components/ui/badge";
import { looksLikeHtml, postTableClass, sanitizePostHtml } from "@/lib/post-body";

const backHref = {
  wifi6: "/internet#uu-dai",
  wifi7: "/internet#uu-dai",
  business: "/internet#uu-dai",
  tv: "/truyen-hinh#uu-dai",
  camera: "/camera#uu-dai",
  smoke: "/camera#uu-dai",
} as const;

function PromoView() {
  const id = useSearchParams().get("id") ?? "";
  const { ready, items } = usePublicPromos();
  const promo = findPublicPromo(items, id);

  useEffect(() => {
    if (promo?.title) document.title = `${promo.title} | Viettel`;
  }, [promo?.title]);

  if (!id || (ready && !promo)) {
    return (
      <section className="py-14">
        <p className="mx-auto max-w-6xl px-4 text-sm text-muted-foreground">
          Không tìm thấy ưu đãi.
        </p>
      </section>
    );
  }

  if (!promo) {
    return <p className="px-4 py-14 text-sm text-muted-foreground">Đang mở ưu đãi…</p>;
  }

  const html = looksLikeHtml(promo.content ?? "");
  const date = promo.updatedAt ? new Date(promo.updatedAt) : null;
  const dateLabel =
    date && !Number.isNaN(date.getTime())
      ? date.toLocaleDateString("vi-VN")
      : "";

  return (
    <>
      <SimplePageHero
        title={promo.title}
        description={promo.description}
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Ưu đãi", href: backHref[promo.line] },
          { label: promo.title },
        ]}
      />
      <article className="py-14">
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
          {promo.imageUrl ? (
            <div className="mb-8 overflow-hidden rounded-xl bg-[#fff7f8] ring-1 ring-[#ee0033]/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={promo.imageUrl}
                alt={promo.title}
                className="aspect-[1200/675] w-full object-cover"
              />
            </div>
          ) : null}
          <div className="mb-6 flex flex-wrap items-center gap-2">
            <Badge variant="secondary">Ưu đãi</Badge>
            {dateLabel ? (
              <time className="text-sm text-muted-foreground">{dateLabel}</time>
            ) : null}
          </div>
          {html ? (
            <div
              className={`text-base leading-relaxed text-foreground/90 [&_a]:underline [&_h2]:mt-6 [&_h2]:text-2xl [&_h2]:font-semibold [&_img]:my-4 [&_img]:max-w-full [&_li]:ml-5 [&_ol]:list-decimal [&_p]:mb-4 [&_ul]:list-disc ${postTableClass}`}
              dangerouslySetInnerHTML={{ __html: sanitizePostHtml(promo.content ?? "") }}
            />
          ) : promo.content?.trim() ? (
            <p className="text-base leading-relaxed text-foreground/90">{promo.content}</p>
          ) : null}
          <p className="mt-8 text-sm">
            <Link href={backHref[promo.line]} className="underline underline-offset-4">
              ← Quay lại ưu đãi
            </Link>
          </p>
        </div>
      </article>
    </>
  );
}

export default function PromoPage() {
  return (
    <Suspense>
      <PromoView />
    </Suspense>
  );
}
