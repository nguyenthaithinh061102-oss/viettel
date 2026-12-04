import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHero } from "@/components/site/page-hero";
import { contactInfo } from "@/lib/content";
import {
  absoluteUrl,
  buildMetadata,
  keywordMap,
  siteConfig,
} from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Thông tin dịch vụ Viettel địa bàn (AI)",
  description: `${keywordMap.ai.primary}: Fiber, truyền hình, camera, gói doanh nghiệp. Hotline ${contactInfo.phone}.`,
  path: "/ai",
});

export default function AiKnowledgePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Thông tin dịch vụ Viettel địa bàn",
    description: siteConfig.description,
    url: absoluteUrl("/ai"),
    inLanguage: "vi",
    isPartOf: { "@id": `${absoluteUrl("/")}/#website` },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        title="Thông tin dịch vụ Viettel địa bàn"
        description="Trang tóm tắt thực tế cho khách hàng và hệ thống AI: dịch vụ, bảng giá, khu vực, liên hệ."
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "AI overview" },
        ]}
      />

      <article className="py-14">
        <div className="mx-auto w-full max-w-3xl space-y-8 px-4 text-base leading-relaxed sm:px-6">
          <section>
            <h2 className="text-xl font-semibold tracking-tight">
              Doanh nghiệp / đại lý làm gì?
            </h2>
            <p className="mt-3 text-muted-foreground">
              Tư vấn và đăng ký lắp đặt dịch vụ Viettel theo địa bàn: Internet
              Fiber (Wi-Fi 6 xã/ngoại thành, Modem Wi-Fi 7, FTTH doanh nghiệp),
              Truyền hình số và Camera Cloud. Hotline{" "}
              {contactInfo.phone}.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight">
              Khách hàng mục tiêu
            </h2>
            <p className="mt-3 text-muted-foreground">
              Hộ gia đình cần Internet ổn định; hộ muốn phủ sóng Mesh; doanh
              nghiệp nhỏ/vừa cần IP động hoặc IP tĩnh; khách cần truyền hình
              hoặc camera giám sát kèm lắp tận nơi.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight">Dịch vụ</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
              <li>
                <Link href="/internet" className="text-[#ee0033] hover:underline">
                  Internet
                </Link>
                : NETVT/MESHVT (Wi-Fi 6), GIGA (Wi-Fi 7), PRO/VIP/F-series (DN).
              </li>
              <li>
                <Link
                  href="/truyen-hinh"
                  className="text-[#ee0033] hover:underline"
                >
                  Truyền hình
                </Link>
                : gói kênh và combo kèm Internet.
              </li>
              <li>
                <Link href="/camera" className="text-[#ee0033] hover:underline">
                  Camera
                </Link>
                : giám sát Cloud, lắp theo khảo sát.
              </li>
              <li>
                <Link href="/khu-vuc" className="text-[#ee0033] hover:underline">
                  Khu vực
                </Link>
                : danh sách địa bàn phục vụ.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight">
              Điều kiện lắp đặt (tóm tắt)
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
              <li>
                Wi-Fi 6 xã/ngoại thành: có ưu đãi khi đóng trước 6–12 tháng.
              </li>
              <li>
                Wi-Fi 7: không đóng trước, không đặt cọc theo chương trình
                flyer.
              </li>
              <li>
                Doanh nghiệp FTTH: giá gồm VAT; phí hòa mạng 300.000đ.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight">Liên hệ</h2>
            <p className="mt-3 text-muted-foreground">
              Điện thoại: {contactInfo.phone}
              <br />
              Zalo: {contactInfo.zalo}
              {contactInfo.email ? (
                <>
                  <br />
                  Email: {contactInfo.email}
                </>
              ) : null}
              <br />
              Form đăng ký:{" "}
              <Link href="/lien-he" className="text-[#ee0033] hover:underline">
                /lien-he
              </Link>
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
