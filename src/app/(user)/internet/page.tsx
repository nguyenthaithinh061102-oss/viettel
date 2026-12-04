import { JsonLd } from "@/components/seo/json-ld";
import { ContactCta } from "@/components/site/contact-cta";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { PageHero } from "@/components/site/page-hero";
import {
  StoredPackageList,
  StoredPromoBlocks,
} from "@/components/site/stored-catalog";
import { getFaqsByCategory } from "@/lib/content";
import {
  buildMetadata,
  faqPageJsonLd,
  keywordMap,
  serviceJsonLd,
} from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Bảng giá Internet Viettel – Hộ gia đình & Doanh nghiệp",
  description: `${keywordMap.internet.primary}: Wi-Fi 6 xã/ngoại thành, Modem Wi-Fi 7, FTTH doanh nghiệp PRO/MESHPRO/VIP. Tư vấn 0978.04.0606.`,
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
        description="Hộ gia đình: Wi-Fi 6 xã / Modem Wi-Fi 7. Doanh nghiệp: PRO·MESHPRO (IP động) và VIP·F-series (IP tĩnh). Tư vấn 0978.04.0606."
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Internet" },
        ]}
      />
      <StoredPromoBlocks />
      <StoredPackageList category="internet" title="Gói Internet" />

      <section className="bg-muted/30 py-14">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <h2 className="mb-6 text-2xl font-semibold tracking-tight">
            Câu hỏi về Internet
          </h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>
      <ContactCta title="Đăng ký lắp Internet — 0978.04.0606" />
    </>
  );
}
