import { BlurFade } from "@/components/landing/blur-fade";
import { JsonLd } from "@/components/seo/json-ld";
import { ContactCta } from "@/components/site/contact-cta";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { InstallPromoGrid } from "@/components/site/install-promo-grid";
import { PackageGrid } from "@/components/site/package-grid";
import { PackageSeriesBanner } from "@/components/site/package-series-banner";
import { PageHero } from "@/components/site/page-hero";
import { PromoPostsSection } from "@/components/site/promo-posts-section";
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
  const packageOptions = groups.map((group) => ({
    key: group.key,
    label: jumpLabels[group.key] ?? group.title,
    href: `#${group.key}`,
  }));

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
        title="Trải nghiệm Internet không giới hạn"
        priceFrom="Từ 195.000đ/tháng"
        benefits={[
          "Băng thông lên tới 1 Gbps, tối thiểu 300 Mbps",
          "Tặng miễn phí Modem Wi‑Fi thế hệ thứ 6",
        ]}
        imageSrc={seedImages.internetHeroFamily}
        imageAlt="Gia đình kết nối Internet Viettel - phủ sóng ổn định cả nhà"
        imageLayout="illustration"
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Internet" },
        ]}
        packageOptions={packageOptions}
        packagePickerLabel="Chọn nhóm gói"
        secondaryCta={{
          label: "Kiểm tra địa chỉ lắp đặt",
          href: "/khu-vuc",
        }}
      />

      {groups.map((group, index) => (
        <section
          key={group.key}
          id={group.key}
          className={cn(
            "scroll-mt-24 py-10 sm:scroll-mt-20 sm:py-12",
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
      <ContactCta title="Đăng ký lắp Internet - 0979.243.365" />
    </>
  );
}
