import { BlurFade } from "@/components/landing/blur-fade";
import { JsonLd } from "@/components/seo/json-ld";
import { ContactCta } from "@/components/site/contact-cta";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { PackageGrid } from "@/components/site/package-grid";
import { PageHero } from "@/components/site/page-hero";
import { ServiceSiblingNav } from "@/components/site/service-sibling-nav";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getFaqsByCategory, getPackagesByCategory } from "@/lib/content";
import { seedImages } from "@/lib/content/promo-images";
import { buildMetadata, keywordMap, serviceJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Lắp camera Viettel",
  description: `${keywordMap.camera.primary}: Cloud, xem từ điện thoại, khảo sát và lắp tận nơi. Hotline 0979.243.365.`,
  path: "/camera",
  imagePath: "/seed/camera-indoor.jpg",
});

export default function CameraPage() {
  const items = getPackagesByCategory("camera");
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
        description="Lắp camera Full HD, xem từ điện thoại, lưu Cloud. Khảo sát vị trí và báo giá lắp đặt trước khi thi công."
        imageSrc={seedImages.cameraIndoor}
        imageAlt="Camera giám sát Viettel trong nhà"
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Camera" },
        ]}
      />
      <ServiceSiblingNav currentHref="/camera" />
      <section className="py-14">
        <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 sm:px-6 md:grid-cols-3">
          {[
            {
              title: "Thiết bị",
              description: "Camera Full HD, hỗ trợ cảnh báo chuyển động.",
            },
            {
              title: "Cloud",
              description: "Lưu 7 / 15 / 30 ngày tùy gói, xem lại từ app.",
            },
            {
              title: "Lắp đặt",
              description: "Phí lắp theo khảo sát thực tế, báo trước khi làm.",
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
      <section className="border-t py-14">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <h2 className="mb-6 text-2xl font-semibold tracking-tight">
            Gói dịch vụ Camera
          </h2>
          <PackageGrid items={items} />
        </div>
      </section>
      <section className="border-t bg-muted/30 py-14">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <h2 className="mb-6 text-2xl font-semibold tracking-tight">
            Câu hỏi về Camera
          </h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>
      <ContactCta title="Đăng ký lắp Camera" />
    </>
  );
}
