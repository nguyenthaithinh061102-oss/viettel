import Link from "next/link";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import { Hero } from "@/components/landing/hero";
import { HomeAreas } from "@/components/landing/home-areas";
import { HomeNews } from "@/components/landing/home-news";
import { HomePackageTabs } from "@/components/landing/home-package-tabs";
import { ProcessSteps } from "@/components/landing/process-steps";
import { RegisterSuccessBanner } from "@/components/landing/register-success-banner";
import { ServiceChooser } from "@/components/landing/service-chooser";
import { TrustInternet } from "@/components/landing/trust-internet";
import { WhyUs } from "@/components/landing/why-us";
import { SectionShell } from "@/components/landing/section-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { ContactCta } from "@/components/site/contact-cta";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { Button } from "@/components/ui/button";

const WifiCostCalculator = dynamic(
  () =>
    import("@/components/site/wifi-cost-calculator").then((mod) => ({
      default: mod.WifiCostCalculator,
    })),
  {
    loading: () => (
      <div
        className="mx-auto min-h-[28rem] w-full max-w-[1264px] px-5 md:px-12"
        aria-hidden
      />
    ),
  }
);
import { getLandingPackages } from "@/lib/content";
import {
  getActiveHomePosts,
  getHomeFaqs,
} from "@/lib/content/landing";
import {
  buildMetadata,
  faqPageJsonLd,
  keywordMap,
  localBusinessJsonLd,
  webSiteJsonLd,
} from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Lắp mạng Viettel - Internet, Truyền hình, Camera",
  description: `Tư vấn ${keywordMap.home.primary}, Fiber Wi-Fi 6/7, truyền hình và camera theo địa bàn. Hotline 0979.243.365.`,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const internetPackages = getLandingPackages("internet", 3);
  const tvPackages = getLandingPackages("truyen-hinh", 3);
  const cameraPackages = getLandingPackages("camera", 3);
  const homeFaqs = getHomeFaqs(7);
  const latestPosts = getActiveHomePosts(3);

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
      <JsonLd
        data={[
          localBusinessJsonLd(),
          webSiteJsonLd(),
          faqPageJsonLd(homeFaqs),
        ]}
      />
      <Suspense fallback={null}>
        <RegisterSuccessBanner />
      </Suspense>

      <Hero />
      <ServiceChooser />
      <HomePackageTabs tabs={packageTabs} />
      <WifiCostCalculator />
      <TrustInternet />
      <WhyUs />
      <ProcessSteps />
      <HomeAreas />
      <HomeNews posts={latestPosts} />

      <SectionShell
        id="faq"
        tone="muted"
        title="Câu hỏi thường gặp"
        description="Phủ sóng, phí hòa mạng, thời gian lắp và hỗ trợ sau bàn giao."
      >
        <FaqAccordion items={homeFaqs} />
        <div className="mt-6">
          <Button
            nativeButton={false}
            render={<Link href="/lien-he" />}
            variant="outline"
            className="border-line text-ink hover:border-brand/40 hover:bg-brand-soft hover:text-brand"
          >
            Còn thắc mắc? Liên hệ tư vấn
          </Button>
        </div>
      </SectionShell>

      <ContactCta
        variant="brand"
        title="Sẵn sàng lắp đặt?"
        description="Gọi hoặc nhắn Zalo, gửi địa chỉ để kiểm tra phủ sóng và nhận báo giá trong ngày."
      />
    </>
  );
}
