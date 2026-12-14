import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { ContactCta } from "@/components/site/contact-cta";
import { PackageGrid } from "@/components/site/package-grid";
import { SimplePageHero } from "@/components/site/simple-page-hero";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  areas,
  contactInfo,
  getAreaBySlug,
  getLandingPackages,
} from "@/lib/content";
import {
  areaServiceJsonLd,
  breadcrumbJsonLd,
  buildMetadata,
} from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return areas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) return { title: "Khu vực" };
  return buildMetadata({
    title: area.seoTitle,
    description: area.seoDescription,
    path: `/khu-vuc/${area.slug}`,
  });
}

export default async function AreaDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) notFound();

  const featured = getLandingPackages("internet", 3);
  const tel = contactInfo.phone.replace(/\s/g, "");

  return (
    <>
      <JsonLd
        data={[
          areaServiceJsonLd(area),
          breadcrumbJsonLd([
            { name: "Trang chủ", path: "/" },
            { name: "Khu vực", path: "/khu-vuc" },
            { name: area.name, path: `/khu-vuc/${area.slug}` },
          ]),
        ]}
      />
      <SimplePageHero
        title={`Lắp mạng Viettel tại ${area.name}`}
        description={area.intro}
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Khu vực", href: "/khu-vuc" },
          { label: area.name },
        ]}
      />
      <section className="py-14">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Phường / xã hỗ trợ</CardTitle>
                <CardDescription>{area.district}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="grid gap-2 md:grid-cols-2">
                  {area.wards.map((ward) => (
                    <li
                      key={ward}
                      className="rounded-lg bg-muted/60 px-3 py-2 text-sm"
                    >
                      {ward}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <div>
              <h2 className="mb-4 text-2xl font-semibold tracking-tight">
                Gói phổ biến tại {area.name}
              </h2>
              <PackageGrid items={featured} />
            </div>
          </div>

          <Card className="h-fit lg:sticky lg:top-24">
            <CardHeader>
              <CardTitle>Người phụ trách</CardTitle>
              <CardDescription>{contactInfo.role}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <p className="text-lg font-semibold">{contactInfo.name}</p>
              <p>Hotline: {contactInfo.phone}</p>
              <p>Email: {contactInfo.email}</p>
              <div className="flex flex-col gap-2">
                <Button
                  nativeButton={false}
                  render={<Link href={`tel:${tel}`} />}
                  className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
                >
                  Gọi tư vấn
                </Button>
                <Button
                  nativeButton={false}
                  render={
                    <Link
                      href={`https://zalo.me/${contactInfo.zalo}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                  variant="outline"
                >
                  Chat Zalo
                </Button>
                <Button
                  nativeButton={false}
                  render={<Link href={`/lien-he?khu-vuc=${area.slug}`} />}
                  variant="secondary"
                >
                  Gửi form tư vấn
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
      <ContactCta title={`Tư vấn lắp đặt tại ${area.name}`} />
    </>
  );
}
