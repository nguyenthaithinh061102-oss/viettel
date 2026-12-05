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
  title: "Gói truyền hình Viettel",
  description: `${keywordMap.tv.primary}: kênh giải trí, thể thao, thiếu nhi và combo Internet. Tư vấn 0978.040.606.`,
  path: "/truyen-hinh",
  imagePath: "/seed/tv360.jpg",
});

export default function TvPage() {
  const faqs = getFaqsByCategory("tv");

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
        description="Gói cơ bản App 30.000đ, Box 60.000đ. Gói nâng cao App 50.000đ, Box 80.000đ. Giá theo ảnh quảng cáo, cần xác minh còn hiệu lực."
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
      <StoredPromoBlocks lines={["tv"]} />
      <StoredPackageList category="truyen-hinh" title="Gói truyền hình" />
      <section className="py-14">
        <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 sm:px-6 md:grid-cols-3">
          {[
            {
              title: "Giải trí",
              description: "Phim truyện, show thực tế, kênh thiếu nhi.",
            },
            {
              title: "Thể thao",
              description:
                "Mục thể thao có trên quảng cáo. Quyền xem từng giải đấu cần xác minh.",
            },
            {
              title: "App hoặc Box",
              description:
                "App xem trên TV360. Box gồm đầu thu. Giá combo Internet nằm ở trang Internet.",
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
            Câu hỏi về truyền hình
          </h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>
      <ContactCta title="Đăng ký truyền hình — 0978.040.606" />
    </>
  );
}
