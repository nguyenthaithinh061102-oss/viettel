import Link from "next/link";
import { Suspense } from "react";
import { BlurFade } from "@/components/landing/blur-fade";
import { ContactForm } from "@/components/landing/contact-form";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHero } from "@/components/site/page-hero";
import { Button } from "@/components/ui/button";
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
  title: "Đăng ký lắp mạng Viettel - Liên hệ tư vấn",
  description: `${keywordMap.contact.primary}. Hotline ${contactInfo.phone}. Khảo sát miễn phí theo địa bàn.`,
  path: "/lien-he",
});

export default function ContactPage() {
  const tel = contactInfo.phone.replace(/\s/g, "");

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
                <p>
                  <span className="text-muted-foreground">Hotline: </span>
                  <a href={`tel:${tel}`} className="font-medium underline">
                    {contactInfo.phone}
                  </a>
                </p>
                <p>
                  <span className="text-muted-foreground">Zalo: </span>
                  <a
                    href={`https://zalo.me/${contactInfo.zalo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium underline"
                  >
                    {contactInfo.zalo}
                  </a>
                </p>
                <p>
                  <span className="text-muted-foreground">Email: </span>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="font-medium underline"
                  >
                    {contactInfo.email}
                  </a>
                </p>

                <div>
                  <p className="mb-2 font-medium">Khu vực hỗ trợ chi tiết</p>
                  <ul className="grid gap-2 md:grid-cols-2">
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

                <div className="flex flex-wrap gap-2 pt-2">
                  <Button
                    nativeButton={false}
                    render={<Link href={`tel:${tel}`} />}
                    className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
                  >
                    Gọi ngay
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
                </div>
              </CardContent>
            </Card>
          </BlurFade>

          <BlurFade delay={0.12}>
            <Card>
              <CardHeader>
                <CardTitle>Đăng ký tư vấn</CardTitle>
                <CardDescription>
                  Form demo UI - chưa gửi lên server. Điền thông tin để chuẩn bị
                  kết nối backend sau.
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
