import { AreaList } from "@/components/site/area-list";
import { ContactCta } from "@/components/site/contact-cta";
import { PageHero } from "@/components/site/page-hero";
import { areas } from "@/lib/content";
import { buildMetadata, keywordMap } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Khu vực lắp mạng Viettel toàn quốc",
  description: `${keywordMap.areas.primary}: ${areas.map((a) => a.name).join(", ")} và các tỉnh/thành khác. Kiểm tra phủ sóng theo địa chỉ.`,
  path: "/khu-vuc",
});

export default function AreasPage() {
  return (
    <>
      <PageHero
        title="Lắp đặt trên toàn quốc"
        description="Chọn khu vực gần bạn hoặc gửi địa chỉ để kiểm tra phủ sóng Viettel Fiber, xếp lịch khảo sát và nhận báo giá."
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Khu vực" },
        ]}
      />
      <section className="py-14">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <AreaList items={areas} />
        </div>
      </section>
      <ContactCta title="Kiểm tra phủ sóng địa chỉ nhà bạn" />
    </>
  );
}
