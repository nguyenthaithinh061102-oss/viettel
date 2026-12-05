import { JsonLd } from "@/components/seo/json-ld";
import { ContactCta } from "@/components/site/contact-cta";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { PageHero } from "@/components/site/page-hero";
import { ServiceSiblingNav } from "@/components/site/service-sibling-nav";
import {
  StoredPackageList,
  StoredPromoBlocks,
} from "@/components/site/stored-catalog";
import { getFaqsByCategory } from "@/lib/content";
import { seedImages } from "@/lib/content/promo-images";
import {
  buildMetadata,
  faqPageJsonLd,
  keywordMap,
  serviceJsonLd,
} from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Bảng giá Internet Viettel – Hộ gia đình & Doanh nghiệp",
  description: `${keywordMap.internet.primary}: Wi-Fi 6 xã/ngoại thành, Modem Wi-Fi 7, FTTH doanh nghiệp PRO/MESHPRO/VIP. Tư vấn 0978.040.606.`,
  path: "/internet",
});

export default function InternetPage() {
  const faqs = getFaqsByCategory("internet");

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
        title="Bảng giá Internet Viettel"
        description="Hộ gia đình: Wi-Fi 6 xã / Modem Wi-Fi 7. Doanh nghiệp: PRO·MESHPRO (IP động) và VIP·F-series (IP tĩnh). Tư vấn 0978.040.606."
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
      <StoredPromoBlocks />
      <StoredPackageList category="internet" title="Gói Internet" />

      <section className="border-t bg-muted/30 py-14">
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
      <ContactCta title="Đăng ký lắp Internet — 0978.040.606" />
    </>
  );
}
