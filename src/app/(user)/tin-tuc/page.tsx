import { JsonLd } from "@/components/seo/json-ld";
import { ContactCta } from "@/components/site/contact-cta";
import { NewsTabs } from "@/components/site/news-tabs";
import { SimplePageHero } from "@/components/site/simple-page-hero";
import { faqs, posts } from "@/lib/content";
import { buildMetadata, faqPageJsonLd, keywordMap } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Tin tức & Hỏi đáp Viettel",
  description: `${keywordMap.news.primary}: tư vấn chọn gói, hướng dẫn Wi-Fi và ưu đãi lắp mới.`,
  path: "/tin-tuc",
});

export default function NewsPage() {
  return (
    <>
      <JsonLd data={faqPageJsonLd(faqs)} />
      <SimplePageHero
        title="Tin tức – Hỏi đáp"
        description="Tư vấn chọn gói, hướng dẫn sử dụng và giải đáp thắc mắc lắp đặt."
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Tin tức" },
        ]}
      />
      <section className="py-14">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <NewsTabs posts={posts} faqs={faqs} />
        </div>
      </section>
      <ContactCta />
    </>
  );
}
