import { HomeAreas } from "@/components/landing/home-areas";
import { ContactCta } from "@/components/site/contact-cta";
import { PageHero } from "@/components/site/page-hero";
import { vietnamRegions } from "@/lib/content/landing";
import { buildMetadata, keywordMap } from "@/lib/seo";

const provinceCount = vietnamRegions.reduce(
  (sum, region) => sum + region.provinces.length,
  0
);

export const metadata = buildMetadata({
  title: "Khu vực lắp mạng Viettel toàn quốc",
  description: `${keywordMap.areas.primary}: Miền Bắc, Miền Trung, Miền Nam – ${provinceCount} tỉnh/thành. Kiểm tra phủ sóng Viettel Fiber theo địa chỉ.`,
  path: "/khu-vuc",
});

export default function AreasPage() {
  return (
    <>
      <PageHero
        title="Lắp đặt trên toàn quốc"
        description="Chọn miền và tỉnh/thành gần bạn để kiểm tra phủ sóng Viettel Fiber, xếp lịch khảo sát và nhận báo giá."
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Khu vực" },
        ]}
      />
      <HomeAreas showDetailLink={false} />
      <ContactCta title="Kiểm tra phủ sóng địa chỉ nhà bạn" />
    </>
  );
}
