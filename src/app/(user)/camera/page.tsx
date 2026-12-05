import { JsonLd } from "@/components/seo/json-ld";
import { ContactCta } from "@/components/site/contact-cta";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { PackageGrid } from "@/components/site/package-grid";
import { PageHero } from "@/components/site/page-hero";
import { PromoPostsSection } from "@/components/site/promo-posts-section";
import {
  getFaqsByCategory,
  getPackagesByCategory,
  getPostsByCategory,
} from "@/lib/content";
import { contactInfo } from "@/lib/content/contact";
import { seedImages } from "@/lib/content/promo-images";
import { buildMetadata, serviceJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Lắp camera Viettel từ 99.000đ/tháng – Khảo sát tận nơi",
  description:
    "Lắp camera Viettel Full HD, Cloud 7/15/30 ngày, xem từ điện thoại. Khảo sát và báo giá trước khi thi công tại TP.HCM. Số tư vấn viên: 0979.243.365.",
  path: "/camera",
  imagePath: "/seed/camera-outdoor.jpg",
});

export default function CameraPage() {
  const items = getPackagesByCategory("camera");
  const faqs = getFaqsByCategory("camera");
  const promoPosts = getPostsByCategory("uu-dai").filter(
    (post) => !post.title.startsWith("[Đã kết thúc]")
  );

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
        priceFrom="Từ 99.000đ/tháng"
        description="Camera giám sát Full HD, xem từ điện thoại, lưu Cloud theo gói. Khảo sát vị trí và báo giá lắp đặt trước khi thi công."
        benefits={[
          "Full HD, cảnh báo chuyển động",
          "Cloud 7 / 15 / 30 ngày tùy gói - ghi rõ trên từng gói",
          "Phí lắp theo khảo sát; miễn phí lắp tiêu chuẩn chỉ khi đủ điều kiện chương trình",
        ]}
        imageSrc={seedImages.cameraOutdoor}
        imageAlt="Camera giám sát Viettel lắp ngoài trời"
        imageLayout="split"
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Camera" },
        ]}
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
          <PackageGrid items={items} />
        </div>
      </section>

      <PromoPostsSection
        posts={promoPosts}
        description="Bài viết ưu đãi còn hiệu lực hoặc điều kiện đóng trước - luôn xác nhận lại với tư vấn viên trước khi đăng ký."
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
      <ContactCta title={`Đăng ký lắp Camera - ${contactInfo.phone}`} />
    </>
  );
}
