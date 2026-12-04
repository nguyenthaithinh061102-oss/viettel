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
  title: "Gói truyền hình Viettel",
  description: `${keywordMap.tv.primary}: kênh giải trí, thể thao, thiếu nhi và combo Internet. Tư vấn 0979.243.365.`,
  path: "/truyen-hinh",
  imagePath: "/seed/tv360.jpg",
});

export default function TvPage() {
  const items = getPackagesByCategory("truyen-hinh");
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
        description="Hàng trăm kênh giải trí, thể thao và thiếu nhi. Xem trên TV Box, hỗ trợ xem lại."
        imageSrc={seedImages.tv360}
        imageAlt="Truyền hình số Viettel TV360"
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Truyền hình" },
        ]}
      />
      <ServiceSiblingNav currentHref="/truyen-hinh" />
      <section className="py-14">
        <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 sm:px-6 md:grid-cols-3">
          {[
            {
              title: "Giải trí",
              description: "Phim truyện, show thực tế, kênh thiếu nhi.",
            },
            {
              title: "Thể thao",
              description: "Trận đấu nóng, kênh thể thao quốc tế chọn lọc.",
            },
            {
              title: "Combo tiết kiệm",
              description: "Đăng ký kèm Fiber giảm thêm trên tổng gói.",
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
            Danh sách gói truyền hình
          </h2>
          <PackageGrid items={items} />
        </div>
      </section>
      <section className="border-t bg-muted/30 py-14">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <h2 className="mb-6 text-2xl font-semibold tracking-tight">
            Câu hỏi về truyền hình
          </h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>
      <ContactCta title="Đăng ký truyền hình" />
    </>
  );
}
