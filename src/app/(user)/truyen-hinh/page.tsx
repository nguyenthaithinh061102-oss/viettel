import { JsonLd } from "@/components/seo/json-ld";
import { ContactCta } from "@/components/site/contact-cta";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { PackageGrid } from "@/components/site/package-grid";
import { PageHero } from "@/components/site/page-hero";
import { PromoPostsSection } from "@/components/site/promo-posts-section";
import { ServiceSiblingNav } from "@/components/site/service-sibling-nav";
import {
  getFaqsByCategory,
  getPackagesByCategory,
  getPostsByCategory,
} from "@/lib/content";
import { seedImages } from "@/lib/content/promo-images";
import { buildMetadata, keywordMap, serviceJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Gói truyền hình Viettel",
  description: `${keywordMap.tv.primary}: kênh giải trí, thể thao, thiếu nhi và combo Internet. Tư vấn 0979.243.365.`,
  path: "/truyen-hinh",
  imagePath: "/seed/tv360.jpg",
});

export default function TvPage() {
  const items = getPackagesByCategory("truyen-hinh");
  const faqs = getFaqsByCategory("tv");
  const promoPosts = getPostsByCategory("uu-dai");

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Truyền hình Viettel",
          description: metadata.description as string,
          path: "/truyen-hinh",
          serviceType: "Television",
        })}
      />
      <PageHero
        title="Truyền hình số Viettel"
        priceFrom="Từ 80.000đ/tháng"
        description="Hàng trăm kênh giải trí, thể thao và thiếu nhi. Xem trên TV Box, hỗ trợ xem lại."
        benefits={[
          "Kênh giải trí & thiếu nhi",
          "Gói thể thao chọn lọc",
          "Combo tiết kiệm kèm Fiber",
        ]}
        imageSrc={seedImages.tv360}
        imageAlt="Truyền hình số Viettel TV360"
        imageLayout="split"
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Truyền hình" },
        ]}
      />
      <ServiceSiblingNav currentHref="/truyen-hinh" />

      <section className="bg-[#fff7f8]/60 py-10 sm:py-12">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-3 text-xl font-bold tracking-tight text-[#111] sm:text-2xl">
                <span
                  aria-hidden
                  className="h-6 w-1 shrink-0 rounded-full bg-[#ee0033]"
                />
                Danh sách gói truyền hình
              </h2>
              <p className="mt-2 text-sm text-[#666]">
                Chọn gói phù hợp — đăng ký tư vấn để kích hoạt.
              </p>
            </div>
          </div>
          <PackageGrid items={items} />
        </div>
      </section>

      <PromoPostsSection
        posts={promoPosts}
        description="Khuyến mãi combo Internet + Truyền hình và chương trình lắp mới đang áp dụng."
      />

      <section className="border-t border-[#ee0033]/10 bg-[#fff7f8] py-10 sm:py-12">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <h2 className="mb-5 flex items-center gap-3 text-xl font-bold tracking-tight text-[#111] sm:mb-6 sm:text-2xl">
            <span
              aria-hidden
              className="h-6 w-1 shrink-0 rounded-full bg-[#ee0033]"
            />
            Câu hỏi về truyền hình
          </h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>
      <ContactCta title="Đăng ký truyền hình — 0979.243.365" />
    </>
  );
}
