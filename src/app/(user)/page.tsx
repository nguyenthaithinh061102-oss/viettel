import Link from "next/link";
import { Suspense } from "react";
import { DiscoverStrip } from "@/components/landing/discover-strip";
import { Hero } from "@/components/landing/hero";
import { HomeAreas } from "@/components/landing/home-areas";
import { HomeNews } from "@/components/landing/home-news";
import { HomePackageTabs } from "@/components/landing/home-package-tabs";
import { ServiceChooser } from "@/components/landing/service-chooser";
import { RegisterSuccessBanner } from "@/components/landing/register-success-banner";
import { JsonLd } from "@/components/seo/json-ld";
import { ContactCta } from "@/components/site/contact-cta";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { PromoBanner } from "@/components/site/promo-banner";
import { BlurFade } from "@/components/landing/blur-fade";
import { SectionShell } from "@/components/landing/section-shell";
import { Button } from "@/components/ui/button";
import {
  getFaqsByCategory,
  getLandingPackages,
  posts,
} from "@/lib/content";
import {
  buildMetadata,
  keywordMap,
  localBusinessJsonLd,
  webSiteJsonLd,
} from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Lắp mạng Viettel — Internet, Truyền hình, Camera",
  description: `Tư vấn ${keywordMap.home.primary}, Fiber Wi-Fi 6/7, truyền hình và camera theo địa bàn. Hotline 0979.243.365.`,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const internetPackages = getLandingPackages("internet", 3);
  const tvPackages = getLandingPackages("truyen-hinh", 3);
  const cameraPackages = getLandingPackages("camera", 3);
  const homeFaqs = getFaqsByCategory("chung").slice(0, 3);
  const latestPosts = posts.slice(0, 4);

  const packageTabs = [
    {
      value: "internet",
      label: "Internet",
      href: "/internet",
      items: internetPackages,
    },
    {
      value: "tv",
      label: "Truyền hình",
      href: "/truyen-hinh",
      items: tvPackages,
    },
    {
      value: "camera",
      label: "Camera",
      href: "/camera",
      items: cameraPackages,
    },
  ].filter((tab) => tab.items.length > 0);

  return (
    <>
      <JsonLd data={[localBusinessJsonLd(), webSiteJsonLd()]} />
      <Suspense fallback={null}>
        <RegisterSuccessBanner />
      </Suspense>

      <Hero />
      <DiscoverStrip />
      <ServiceChooser />
      <HomePackageTabs tabs={packageTabs} />
      <PromoBanner />
      <HomeAreas />
      <HomeNews posts={latestPosts} />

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
