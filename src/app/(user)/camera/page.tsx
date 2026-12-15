import dynamic from "next/dynamic";
import { JsonLd } from "@/components/seo/json-ld";
import { ContactCta } from "@/components/site/contact-cta";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { PageHero } from "@/components/site/page-hero";
import { getFaqsByCategory, getPackagesByCategory } from "@/lib/content";
import { contactInfo } from "@/lib/content/contact";
import { seedImages } from "@/lib/content/promo-images";
import { buildMetadata, serviceJsonLd } from "@/lib/seo";

const LivePackageGrid = dynamic(
  () =>
    import("@/components/site/live-catalog").then((mod) => ({
      default: mod.LivePackageGrid,
    })),
  { loading: () => <div className="min-h-[18rem]" aria-hidden /> }
);

const LivePromoSection = dynamic(
  () =>
    import("@/components/site/live-catalog").then((mod) => ({
      default: mod.LivePromoSection,
    })),
  { loading: () => null }
);

const PromoPostsSection = dynamic(
  () =>
    import("@/components/site/promo-posts-section").then((mod) => ({
      default: mod.PromoPostsSection,
    })),
  { loading: () => null }
);

export const metadata = buildMetadata({
  title: "Lắp camera Viettel từ 20.000đ/tháng – Khảo sát tận nơi",
  description:
    "Lắp camera Viettel Full HD, Cloud 1/2/7/15/30 ngày, xem từ điện thoại. Khảo sát và báo giá trước khi thi công tại TP.HCM. Số tư vấn viên: 0978.040.606.",
  path: "/camera",
  imagePath: "/seed/camera-outdoor.webp",
});

export default function CameraPage() {
  const items = getPackagesByCategory("camera");
  const faqs = getFaqsByCategory("camera");

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Lắp camera Viettel",
          description: metadata.description as string,
          path: "/camera",
          serviceType: "Security Camera",
        })}
      />
      <PageHero
        title="Lắp camera Viettel"
        titleTone="black"
        priceFrom="Từ 20.000đ/tháng"
        benefits={[
          "Full HD, cảnh báo chuyển động",
          "Cloud 1/2/7/15/30 ngày tùy gói",
          "Khảo sát vị trí và báo giá trước khi thi công",
        ]}
        imageSrc={seedImages.cameraLanding}
        imageAlt="Camera giám sát Viettel"
        imageLayout="illustration"
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Camera" },
        ]}
        secondaryCta={{
          label: "Kiểm tra địa chỉ lắp đặt",
          href: "/khu-vuc",
        }}
      />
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
              Giá theo tháng là phí dịch vụ/Cloud. Thiết bị, phí lắp và phụ kiện
              báo sau khảo sát. Khu vực: {contactInfo.areas.join("; ")}.
            </p>
          </div>
          <LivePackageGrid category="camera" fallback={items} />
        </div>
      </section>

      <LivePromoSection line="camera" title="Ưu đãi combo Internet + camera" />

      <PromoPostsSection />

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
      <ContactCta title="Đăng ký lắp Camera" />
    </>
  );
}
