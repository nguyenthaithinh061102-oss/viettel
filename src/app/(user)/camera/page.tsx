import { BlurFade } from "@/components/landing/blur-fade";
import { JsonLd } from "@/components/seo/json-ld";
import { ContactCta } from "@/components/site/contact-cta";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { PageHero } from "@/components/site/page-hero";
import { ServiceSiblingNav } from "@/components/site/service-sibling-nav";
import {
  StoredPackageList,
  StoredPromoBlocks,
} from "@/components/site/stored-catalog";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getFaqsByCategory } from "@/lib/content";
import { seedImages } from "@/lib/content/promo-images";
import { buildMetadata, keywordMap, serviceJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Lắp camera Viettel",
  description: `${keywordMap.camera.primary}: Cloud, xem từ điện thoại, khảo sát và lắp tận nơi. Hotline 0978.040.606.`,
  path: "/camera",
  imagePath: "/seed/camera-outdoor.jpg",
});

export default function CameraPage() {
  const faqs = getFaqsByCategory("camera");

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
        description="Có camera trong nhà và ngoài trời. Camera bán lẻ chưa có giá niêm yết. Combo Internet kèm camera có giá theo tháng ở bên dưới."
        benefits={[
          "Camera trong nhà & ngoài trời",
          "Combo Internet + camera giá theo tháng",
          "Khảo sát vị trí, báo phí trước khi lắp",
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
      <StoredPromoBlocks lines={["camera"]} />
      <StoredPackageList category="camera" title="Combo Internet + camera" />
      <section className="border-b py-8">
        <div className="mx-auto w-full max-w-6xl px-4 text-sm text-muted-foreground sm:px-6">
          Quảng cáo nêu Full HD, xoay 360° và nhận diện AI, chưa đủ căn cứ để
          gán cho mọi mẫu. Cloud &quot;chỉ từ 12.000đ&quot; chưa rõ chu kỳ tính
          phí. Camera chưa có giá thì không nằm trong danh mục sản phẩm.
        </div>
      </section>
      <section className="py-14">
        <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 sm:px-6 md:grid-cols-3">
          {[
            {
              title: "Trong nhà và ngoài trời",
              description:
                "Có loại gắn trong nhà và loại gắn ngoài trời. Camera bán lẻ chưa có mã và giá.",
            },
            {
              title: "Cloud",
              description:
                "Combo tặng lưu 01 ngày khi dùng FTTH. Mức 12.000đ chưa rõ chu kỳ.",
            },
            {
              title: "Lắp đặt",
              description:
                "Combo ghi phí hòa mạng 300.000đ/thuê bao. Camera lẻ liên hệ tư vấn.",
            },
          ].map((item, index) => (
            <BlurFade key={item.title} delay={0.08 * (index + 1)}>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
              </Card>
            </BlurFade>
          ))}
        </div>
      </section>
      <section className="border-t bg-muted/30 py-14">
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
      <ContactCta title="Đăng ký lắp Camera — 0978.040.606" />
    </>
  );
}
