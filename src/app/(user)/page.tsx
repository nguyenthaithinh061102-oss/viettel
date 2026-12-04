import Link from "next/link";
import { Suspense } from "react";
import { DiscoverStrip } from "@/components/landing/discover-strip";
import { Hero } from "@/components/landing/hero";
import { HomeNews } from "@/components/landing/home-news";
import { QuickActions } from "@/components/landing/quick-actions";
import { RegisterSuccessBanner } from "@/components/landing/register-success-banner";
import { JsonLd } from "@/components/seo/json-ld";
import { AreaList } from "@/components/site/area-list";
import { ContactCta } from "@/components/site/contact-cta";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { StoredHomePackages } from "@/components/site/stored-catalog";
import { PromoBanner } from "@/components/site/promo-banner";
import { BlurFade } from "@/components/landing/blur-fade";
import { Button } from "@/components/ui/button";
import { areas, getFaqsByCategory } from "@/lib/content";
import {
  buildMetadata,
  keywordMap,
  localBusinessJsonLd,
  webSiteJsonLd,
} from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Lắp mạng Viettel — Internet, Truyền hình, Camera",
  description: `Tư vấn ${keywordMap.home.primary}, Fiber Wi-Fi 6/7, truyền hình và camera theo địa bàn. Hotline 0978.04.0606.`,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const homeFaqs = getFaqsByCategory("chung").slice(0, 3);

  return (
    <>
      <JsonLd data={[localBusinessJsonLd(), webSiteJsonLd()]} />
      <Suspense fallback={null}>
        <RegisterSuccessBanner />
      </Suspense>

      <Hero />
      <DiscoverStrip />
      <QuickActions />
      <StoredHomePackages />
      <PromoBanner />
      <HomeNews />

      <section className="border-t bg-muted/30 py-14 sm:py-16">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <BlurFade>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Khu vực phục vụ
                </h2>
                <p className="mt-2 text-muted-foreground">
                  Hỗ trợ lắp đặt tận nơi tại các địa bàn phụ trách.
                </p>
              </div>
              <Button
                nativeButton={false}
                render={<Link href="/khu-vuc" />}
                variant="outline"
              >
                Tất cả khu vực
              </Button>
            </div>
          </BlurFade>
          <AreaList items={areas} />
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <BlurFade>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Câu hỏi thường gặp
            </h2>
            <p className="mt-2 mb-8 text-muted-foreground">
              Một số thắc mắc phổ biến trước khi đăng ký lắp đặt.
            </p>
          </BlurFade>
          <FaqAccordion items={homeFaqs} />
          <div className="mt-6">
            <Button
              nativeButton={false}
              render={<Link href="/tin-tuc" />}
              variant="outline"
            >
              Xem thêm tin tức & hỏi đáp
            </Button>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
