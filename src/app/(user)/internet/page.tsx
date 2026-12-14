import dynamic from "next/dynamic";
import { JsonLd } from "@/components/seo/json-ld";
import { ContactCta } from "@/components/site/contact-cta";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { InternetCatalog } from "@/components/site/live-catalog";
import { getFaqsByCategory } from "@/lib/content";
import {
  buildMetadata,
  faqPageJsonLd,
  keywordMap,
  serviceJsonLd,
} from "@/lib/seo";

const PromoPostsSection = dynamic(
  () =>
    import("@/components/site/promo-posts-section").then((mod) => ({
      default: mod.PromoPostsSection,
    })),
  { loading: () => null }
);

export const metadata = buildMetadata({
  title: "Bảng giá Internet Viettel – Hộ gia đình & Doanh nghiệp",
  description: `${keywordMap.internet.primary}: Wi-Fi 6 xã/ngoại thành, Modem Wi-Fi 7, FTTH doanh nghiệp PRO/MESHPRO/VIP. Tư vấn 0979.243.365.`,
  path: "/internet",
  imagePath: "/seed/wifi6-modem.webp",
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
      <InternetCatalog />

      <PromoPostsSection />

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
      <ContactCta title="Đăng ký lắp Internet" />
    </>
  );
}
