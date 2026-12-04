import Link from "next/link";
import { Suspense } from "react";
import { BlurFade } from "@/components/landing/blur-fade";
import { ContactForm } from "@/components/landing/contact-form";
import { JsonLd } from "@/components/seo/json-ld";
import { LiveContactActions, LiveContactLines } from "@/components/site/live-contact-lines";
import { PageHero } from "@/components/site/page-hero";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { areas, contactInfo } from "@/lib/content";
import { buildMetadata, keywordMap, localBusinessJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Đăng ký lắp mạng Viettel — Liên hệ tư vấn",
  description: `${keywordMap.contact.primary}. Hotline ${contactInfo.phone}. Khảo sát miễn phí theo địa bàn.`,
  path: "/lien-he",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <PageHero
        title="Giới thiệu & Liên hệ"
        description={contactInfo.intro}
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Liên hệ" },
        ]}
      />

      <section className="py-14">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-2">
          <BlurFade>
            <Card>
              <CardHeader>
                <CardTitle>{contactInfo.name}</CardTitle>
                <CardDescription>{contactInfo.role}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <LiveContactLines />

                <div>
                  <p className="mb-2 font-medium">Khu vực phục vụ</p>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {areas.map((area) => (
                      <li key={area.slug}>
                        <Link
                          href={`/khu-vuc/${area.slug}`}
                          className="rounded-lg bg-muted/60 px-3 py-2 text-sm hover:bg-muted"
                        >
                          {area.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <LiveContactActions />
              </CardContent>
            </Card>
          </BlurFade>

          <BlurFade delay={0.12}>
            <Card>
              <CardHeader>
                <CardTitle>Đăng ký tư vấn</CardTitle>
                <CardDescription>
                  Điền thông tin để được tư vấn gói cước và lịch lắp đặt.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Suspense fallback={<Skeleton className="h-64 w-full" />}>
                  <ContactForm />
                </Suspense>
              </CardContent>
            </Card>
          </BlurFade>
        </div>
      </section>
    </>
  );
}
