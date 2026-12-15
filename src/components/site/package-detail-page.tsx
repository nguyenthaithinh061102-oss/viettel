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
  type PackageCategory,
} from "@/lib/content";
import {
  categoryBasePath,
  categoryLabel,
  packageDetailPath,
} from "@/lib/content/package-paths";
import {
  breadcrumbJsonLd,
  productOfferJsonLd,
} from "@/lib/seo";

type PackageDetailPageProps = {
  slug: string;
  expectedCategory: PackageCategory;
};

export function PackageDetailPageView({
  slug,
  expectedCategory,
}: PackageDetailPageProps) {
  const item = getPackageBySlug(slug);
  if (!item || item.category !== expectedCategory) notFound();

  const related = getRelatedPackages(slug);
  const label = categoryLabel(item.category);
  const categoryHref = categoryBasePath(item.category);
  const detailPath = packageDetailPath(item);

  return (
    <>
      <JsonLd
        data={[
          productOfferJsonLd(item),
          breadcrumbJsonLd([
            { name: "Trang chủ", path: "/" },
            { name: label, path: categoryHref },
            { name: item.name, path: detailPath },
          ]),
        ]}
      />
      <SimplePageHero
        title={item.name}
        description={item.description}
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label, href: categoryHref },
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
                href={categoryHref}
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
