import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { PackageCard } from "@/components/site/package-card";
import { PackageDetail } from "@/components/site/package-detail";
import { SimplePageHero } from "@/components/site/simple-page-hero";
import { ContactCta } from "@/components/site/contact-cta";
import {
  getPackageBySlug,
  getRelatedPackages,
  packages,
} from "@/lib/content";
import {
  breadcrumbJsonLd,
  buildMetadata,
  productOfferJsonLd,
} from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return packages.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getPackageBySlug(slug);
  if (!item) {
    return { title: "Gói cước" };
  }
  return buildMetadata({
    title: `${item.name} - ${item.price}`,
    description: `${item.description} Giá ${item.price}. ${item.installFee}.`,
    path: `/goi-cuoc/${item.slug}`,
  });
}

export default async function PackageDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = getPackageBySlug(slug);
  if (!item) notFound();

  const related = getRelatedPackages(slug);
  const categoryLabel =
    item.category === "internet"
      ? "Internet"
      : item.category === "truyen-hinh"
        ? "Truyền hình"
        : "Camera";
  const categoryHref =
    item.category === "internet"
      ? "/internet"
      : item.category === "truyen-hinh"
        ? "/truyen-hinh"
        : "/camera";

  return (
    <>
      <JsonLd
        data={[
          productOfferJsonLd(item),
          breadcrumbJsonLd([
            { name: "Trang chủ", path: "/" },
            { name: categoryLabel, path: categoryHref },
            { name: item.name, path: `/goi-cuoc/${item.slug}` },
          ]),
        ]}
      />
      <SimplePageHero
        title={item.name}
        description={item.description}
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label: categoryLabel, href: categoryHref },
          { label: item.name },
        ]}
      />
      <section className="py-14">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <PackageDetail item={item} />
        </div>
      </section>
      {related.length > 0 ? (
        <section className="border-t bg-muted/30 py-14">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <div className="mb-6 flex items-center justify-between gap-3">
              <h2 className="text-2xl font-semibold tracking-tight">
                Gói liên quan
              </h2>
              <Link
                href={
                  item.category === "internet"
                    ? "/internet"
                    : item.category === "truyen-hinh"
                      ? "/truyen-hinh"
                      : "/camera"
                }
                className="text-sm text-muted-foreground underline-offset-4 hover:underline"
              >
                Xem tất cả
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3">
              {related.map((pkg) => (
                <PackageCard key={pkg.slug} item={pkg} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <ContactCta />
    </>
  );
}
