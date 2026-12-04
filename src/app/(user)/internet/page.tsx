import Link from "next/link";
import { BlurFade } from "@/components/landing/blur-fade";
import { JsonLd } from "@/components/seo/json-ld";
import { ContactCta } from "@/components/site/contact-cta";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { InstallPromoGrid } from "@/components/site/install-promo-grid";
import { PackageGrid } from "@/components/site/package-grid";
import { PackageSeriesBanner } from "@/components/site/package-series-banner";
import { PageHero } from "@/components/site/page-hero";
import { PromoPostsSection } from "@/components/site/promo-posts-section";
import { ServiceSiblingNav } from "@/components/site/service-sibling-nav";
import {
  getFaqsByCategory,
  getInternetPackageGroups,
  getPostsByCategory,
} from "@/lib/content";
import { seedImages } from "@/lib/content/promo-images";
import {
  buildMetadata,
  faqPageJsonLd,
  keywordMap,
  serviceJsonLd,
} from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Bảng giá Internet Viettel – Hộ gia đình & Doanh nghiệp",
  description: `${keywordMap.internet.primary}: Wi-Fi 6 xã/ngoại thành, Modem Wi-Fi 7, FTTH doanh nghiệp PRO/MESHPRO/VIP. Tư vấn 0979.243.365.`,
  path: "/internet",
  imagePath: "/seed/wifi6-modem.jpg",
});

const jumpLabels: Record<string, string> = {
  "wifi6-xa": "Wi‑Fi 6",
  "wifi7-1g": "Wi‑Fi 7 · 1G",
  "wifi7-2g": "Wi‑Fi 7 · 2G",
  "dn-nho": "DN nhỏ",
  "dn-lon": "DN lớn",
};

export default function InternetPage() {
  const groups = getInternetPackageGroups();
  const faqs = getFaqsByCategory("internet");
  const promoPosts = getPostsByCategory("uu-dai");

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: "Internet Viettel",
            description: metadata.description as string,
            path: "/internet",
            serviceType: "Fiber Internet",
          }),
          faqPageJsonLd(faqs),
        ]}
      />
      <PageHero
        title="Internet cáp quang Viettel"
        priceFrom="Từ 195.000đ/tháng"
        description="Băng thông tới 1–2 Gbps. Lắp tận nơi tại địa bàn phụ trách — khảo sát miễn phí."
        benefits={[
          "Modem Wi‑Fi 6 / Wi‑Fi 7 theo gói",
          "Có Mesh phủ sóng nhà nhiều tầng",
          "Gói hộ gia đình & doanh nghiệp rõ ràng",
        ]}
        imageSrc={seedImages.homeInternet}
        imageAlt="Lắp mạng Internet Fiber Viettel tại nhà"
        imageLayout="split"
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Internet" },
        ]}
      />
      <ServiceSiblingNav currentHref="/internet" />

      <div className="sticky top-16 z-40 border-b border-[#0b1220]/8 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl gap-1.5 overflow-x-auto px-4 py-2.5 sm:px-6">
          {groups.map((group) => (
            <Link
              key={group.key}
              href={`#${group.key}`}
              className="shrink-0 rounded-full border border-[#0b1220]/10 bg-[#f4f5f7] px-3.5 py-1.5 text-xs font-semibold text-[#0b1220] transition hover:border-[#ee0033]/40 hover:bg-[#fff7f8] hover:text-[#ee0033] sm:text-sm"
            >
              {jumpLabels[group.key] ?? group.title}
            </Link>
          ))}
        </div>
      </div>

      {groups.map((group, index) => (
        <section
          key={group.key}
          id={group.key}
          className={cn(
            "scroll-mt-32 py-10 sm:scroll-mt-28 sm:py-12",
            index % 2 === 0 ? "bg-[#f7f8fa]" : "bg-white"
          )}
        >
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <BlurFade>
              <PackageSeriesBanner
                title={group.title}
                description={group.description}
                promoLine={group.promoLine}
              />
            </BlurFade>

            {group.showPromos ? (
              <div className="mb-6 sm:mb-8">
                <p className="mb-2 text-xs font-semibold tracking-wide text-[#0b1220]/45 uppercase">
                  {group.promoLine === "wifi7"
                    ? "Điều kiện lắp Wi‑Fi 7"
                    : group.promoLine === "business"
                      ? "Ghi chú doanh nghiệp"
                      : "Ưu đãi / điều kiện Wi‑Fi 6"}
                </p>
                <InstallPromoGrid line={group.promoLine} />
              </div>
            ) : null}

            <PackageGrid items={group.items} />
          </div>
        </section>
      ))}

      <PromoPostsSection posts={promoPosts} />

      <section className="border-t border-[#ee0033]/10 bg-[#fff7f8] py-10 sm:py-12">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <h2 className="mb-5 flex items-center gap-3 text-xl font-bold tracking-tight text-[#111] sm:mb-6 sm:text-2xl">
            <span
              aria-hidden
              className="h-6 w-1 shrink-0 rounded-full bg-[#ee0033]"
            />
            Câu hỏi về Internet
          </h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>
      <ContactCta title="Đăng ký lắp Internet — 0979.243.365" />
    </>
  );
}
