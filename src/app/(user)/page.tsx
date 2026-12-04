import Link from "next/link";
import { Suspense } from "react";
import { DiscoverStrip } from "@/components/landing/discover-strip";
import { Hero } from "@/components/landing/hero";
import { HomeNews } from "@/components/landing/home-news";
import { QuickActions } from "@/components/landing/quick-actions";
import { ServiceChooser } from "@/components/landing/service-chooser";
import { RegisterSuccessBanner } from "@/components/landing/register-success-banner";
import { JsonLd } from "@/components/seo/json-ld";
import { ContactCta } from "@/components/site/contact-cta";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { StoredHomePackages } from "@/components/site/stored-catalog";
import { PromoBanner } from "@/components/site/promo-banner";
import { BlurFade } from "@/components/landing/blur-fade";
import { SectionShell } from "@/components/landing/section-shell";
import { Button } from "@/components/ui/button";
import { getFaqsByCategory } from "@/lib/content";
import {
  buildMetadata,
  keywordMap,
  localBusinessJsonLd,
  webSiteJsonLd,
} from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Lắp mạng Viettel — Internet, Truyền hình, Camera",
  description: `Tư vấn ${keywordMap.home.primary}, Fiber Wi-Fi 6/7, truyền hình và camera theo địa bàn. Hotline 0978.040.606.`,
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
      <ServiceChooser />
      <QuickActions />
      <StoredHomePackages />
      <PromoBanner />
      <HomeNews />

      <SectionShell tone="muted" band="support">
        <BlurFade>
          <h2 className="text-xl font-semibold tracking-tight text-[#0b1220] sm:text-3xl">
            Câu hỏi thường gặp
          </h2>
          <p className="mt-1 mb-6 text-sm text-muted-foreground sm:mt-2 sm:mb-8 sm:text-base">
            Thắc mắc phổ biến trước khi đăng ký lắp đặt.
          </p>
        </BlurFade>
        <FaqAccordion items={homeFaqs} />
        <div className="mt-6">
          <Button
            nativeButton={false}
            render={<Link href="/tin-tuc" />}
            variant="outline"
          >
            Xem tin tức & hỏi đáp
          </Button>
        </div>
      </SectionShell>

      <ContactCta />
    </>
  );
}
