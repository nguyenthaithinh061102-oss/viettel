import { AreaList } from "@/components/site/area-list";
import { ContactCta } from "@/components/site/contact-cta";
import { PageHero } from "@/components/site/page-hero";
import { areas } from "@/lib/content";
import { buildMetadata, keywordMap } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Khu vực lắp mạng Viettel",
  description: `${keywordMap.areas.primary}: ${areas.map((a) => a.name).join(", ")}. Kiểm tra phủ sóng và đăng ký tư vấn.`,
  path: "/khu-vuc",
});

export default function AreasPage() {
  return (
    <>
      <PageHero
        title="Dịch vụ theo khu vực"
        description="Chọn địa bàn bạn đang ở để xem thông tin lắp đặt, phường/xã hỗ trợ và liên hệ người phụ trách."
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
