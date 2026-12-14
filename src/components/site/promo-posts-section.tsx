"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import {
  usePublicPromos,
  type PublicPromo,
} from "@/components/site/package-edits-provider";
import { isPromoArticle } from "@/components/site/install-promo-grid";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { InstallPromo, InstallPromoLine } from "@/lib/content";

type PromoPostsSectionProps = {
  lines?: InstallPromoLine[];
  description?: string;
};

function promoHref(id: string) {
  return `/uu-dai/xem?id=${encodeURIComponent(id)}`;
}

function promoDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("vi-VN");
}

export function PromoOfferCard({
  item,
}: {
  item: InstallPromo & { updatedAt?: string };
}) {
  const date = promoDate(item.updatedAt ?? "");
  return (
    <Link href={promoHref(item.id)} className="block h-full">
      <Card
        id={`uu-dai-item-${item.id}`}
        className="h-full scroll-mt-24 overflow-hidden transition-transform duration-300 hover:-translate-y-1"
      >
        {item.imageUrl ? (
          <div className="aspect-[16/10] bg-[#fff7f8]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.imageUrl}
              alt={item.title}
              width={640}
              height={400}
              loading="lazy"
              decoding="async"
              sizes="(max-width: 768px) 92vw, 420px"
              className="size-full object-cover"
            />
          </div>
        ) : null}
        <CardHeader>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <Badge variant="secondary">Ưu đãi</Badge>
            {date ? (
              <>
                <span aria-hidden className="text-xs text-muted-foreground">
                  ·
                </span>
                <time dateTime={item.updatedAt} className="text-xs text-muted-foreground">
                  {date}
                </time>
              </>
            ) : null}
          </div>
          <CardTitle className="text-base leading-snug">{item.title}</CardTitle>
          {item.description ? (
            <CardDescription>{item.description}</CardDescription>
          ) : null}
        </CardHeader>
      </Card>
    </Link>
  );
}

export function PromoOfferCards({
  items,
}: {
  items: Array<InstallPromo & { updatedAt?: string }>;
}) {
  if (items.length === 0) return null;
  return (
    <div className="phone-h-scroll grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <PromoOfferCard key={item.id} item={item} />
      ))}
    </div>
  );
}

export function PromoPostsSection({
  lines,
  description = "Bài viết khuyến mãi và chương trình lắp mới đang áp dụng.",
}: PromoPostsSectionProps) {
  const { ready, items } = usePublicPromos(lines);
  const seen = new Set<string>();
  const visible = items.filter((item) => {
    if (!isPromoArticle(item) || seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
  const promoKey = visible.map((item) => item.id).join("|");

  useEffect(() => {
    if (!promoKey) return;
    const id = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    if (!id.startsWith("uu-dai")) return;
    document.getElementById(id)?.scrollIntoView({ block: "start" });
  }, [promoKey]);

  if (!ready || visible.length === 0) return null;

  return (
    <section id="uu-dai" className="scroll-mt-24 border-t border-[#ee0033]/10 bg-white py-10 sm:py-12">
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
        <PromoOfferCards items={visible} />
      </div>
    </section>
  );
}

export function findPublicPromo(items: PublicPromo[], id: string) {
  return items.find((item) => item.id === id) ?? null;
}
