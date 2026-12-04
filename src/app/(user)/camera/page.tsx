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
  title: "Lắp camera Viettel",
  description: `${keywordMap.camera.primary}: Cloud, xem từ điện thoại, khảo sát và lắp tận nơi. Hotline 0979.243.365.`,
  path: "/camera",
  imagePath: "/seed/camera-outdoor.jpg",
});

export default function CameraPage() {
  const items = getPackagesByCategory("camera");
  const faqs = getFaqsByCategory("camera");
  const promoPosts = getPostsByCategory("uu-dai");

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Camera Viettel",
          description: metadata.description as string,
          path: "/camera",
          serviceType: "Security Camera",
        })}
      />
      <PageHero
        title="Camera giám sát Viettel"
        priceFrom="Từ 99.000đ/tháng"
        description="Full HD, xem từ điện thoại, lưu Cloud. Khảo sát vị trí và báo giá lắp đặt trước khi thi công."
        benefits={[
          "Camera Full HD, cảnh báo chuyển động",
          "Lưu Cloud 7 / 15 / 30 ngày tùy gói",
          "Phí lắp theo khảo sát — báo trước khi làm",
        ]}
        imageSrc={seedImages.cameraOutdoor}
        imageAlt="Camera giám sát Viettel"
        imageLayout="split"
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Camera" },
        ]}
      />
      <ServiceSiblingNav currentHref="/camera" />

      <section className="bg-[#fff7f8]/60 py-10 sm:py-12">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="mb-6">
            <h2 className="flex items-center gap-3 text-xl font-bold tracking-tight text-[#111] sm:text-2xl">
              <span
                aria-hidden
                className="h-6 w-1 shrink-0 rounded-full bg-[#ee0033]"
              />
              Gói dịch vụ Camera
            </h2>
            <p className="mt-2 text-sm text-[#666]">
              Chọn số mắt và dung lượng Cloud — tư vấn lắp tận nơi.
            </p>
          </div>
          <PackageGrid items={items} />
        </div>
      </section>

      <PromoPostsSection
        posts={promoPosts}
        description="Khuyến mãi Camera Cloud và chương trình lắp mới đang áp dụng."
      />

      <section className="border-t border-[#ee0033]/10 bg-[#fff7f8] py-10 sm:py-12">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <h2 className="mb-5 flex items-center gap-3 text-xl font-bold tracking-tight text-[#111] sm:mb-6 sm:text-2xl">
            <span
              aria-hidden
              className="h-6 w-1 shrink-0 rounded-full bg-[#ee0033]"
            />
            Câu hỏi về Camera
          </h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>
      <ContactCta title="Đăng ký lắp Camera — 0979.243.365" />
    </>
  );
}
