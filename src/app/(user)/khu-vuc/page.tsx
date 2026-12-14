import dynamic from "next/dynamic";
import { ContactCta } from "@/components/site/contact-cta";
import { SimplePageHero } from "@/components/site/simple-page-hero";
import { vietnamRegions } from "@/lib/content/landing";
import { buildMetadata, keywordMap } from "@/lib/seo";

const HomeAreas = dynamic(
  () =>
    import("@/components/landing/home-areas").then((mod) => ({
      default: mod.HomeAreas,
    })),
  {
    loading: () => (
      <div className="mx-auto min-h-[20rem] w-full max-w-[1264px]" aria-hidden />
    ),
  }
);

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
      <SimplePageHero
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
