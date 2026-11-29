import Link from "next/link";
import { Suspense } from "react";
import { DiscoverStrip } from "@/components/landing/discover-strip";
import { Hero } from "@/components/landing/hero";
import { HomeNews } from "@/components/landing/home-news";
import { HomePackageTabs } from "@/components/landing/home-package-tabs";
import { QuickActions } from "@/components/landing/quick-actions";
import { RegisterSuccessBanner } from "@/components/landing/register-success-banner";
import { JsonLd } from "@/components/seo/json-ld";
import { AreaList } from "@/components/site/area-list";
import { ContactCta } from "@/components/site/contact-cta";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { PromoBanner } from "@/components/site/promo-banner";
import { BlurFade } from "@/components/landing/blur-fade";
import { Button } from "@/components/ui/button";
import {
  areas,
  getFaqsByCategory,
  getInternetPackageGroups,
  getPackagesByCategory,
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
  description: `Tư vấn ${keywordMap.home.primary}, Fiber Wi-Fi 6/7, truyền hình và camera theo địa bàn. Hotline 0978.04.0606.`,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const internetGroups = getInternetPackageGroups();
  const wifi6 =
    internetGroups.find((g) => g.key === "wifi6-xa")?.items.slice(0, 3) ?? [];
  const wifi7 = [
    ...(internetGroups.find((g) => g.key === "wifi7-1g")?.items.slice(0, 2) ??
      []),
    ...(internetGroups.find((g) => g.key === "wifi7-2g")?.items.slice(0, 1) ??
      []),
  ];
  const business = [
    ...(internetGroups.find((g) => g.key === "dn-nho")?.items.slice(0, 2) ?? []),
    ...(internetGroups.find((g) => g.key === "dn-lon")?.items.slice(0, 1) ?? []),
  ];
  const tvPackages = getPackagesByCategory("truyen-hinh").slice(0, 3);
  const cameraPackages = getPackagesByCategory("camera").slice(0, 3);
  const homeFaqs = getFaqsByCategory("chung").slice(0, 3);
  const latestPosts = posts.slice(0, 4);

  const packageTabs = [
    {
      value: "wifi6",
      label: "Nhà ở · Xã/ngoại thành",
      href: "/internet#wifi6-xa",
      items: wifi6,
    },
    {
      value: "wifi7",
      label: "Nhà ở · Wi-Fi 7",
      href: "/internet#wifi7-1g",
      items: wifi7,
    },
    {
      value: "dn",
      label: "Công ty",
      href: "/internet#dn-nho",
      items: business,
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
      <QuickActions />
      <HomePackageTabs tabs={packageTabs} />
      <PromoBanner />
      <HomeNews posts={latestPosts} />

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
