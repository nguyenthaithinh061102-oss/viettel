import Image from "next/image";
import Link from "next/link";
import { contactInfo } from "@/lib/content";
import { serviceNav, supportNav } from "@/lib/data";
import { siteConfig } from "@/lib/seo/config";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#14181f] text-white max-lg:pb-[calc(4.5rem+env(safe-area-inset-bottom))]">
      <div className="mx-auto grid w-full max-w-[1264px] gap-8 px-5 py-12 md:grid-cols-4 md:px-12">
        <div className="md:col-span-1">
          <div className="mb-3">
            <Image
              src="/brand/viettel-wordmark.png"
              alt="Lắp đặt Viettel địa bàn"
              width={150}
              height={32}
              className="h-8 w-auto brightness-0 invert"
            />
          </div>
          <p className="text-sm leading-relaxed text-white/70">
            Internet, Truyền hình, Camera - nhận đăng ký lắp đặt trên toàn quốc,
            kiểm tra phủ sóng theo địa chỉ.
          </p>
          <p className="mt-3 text-xs leading-relaxed text-white/50">
            {siteConfig.legalNote}
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold tracking-wider text-white uppercase">
            Dịch vụ
          </h3>
          <ul className="space-y-2">
            {serviceNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-white/70 transition-colors hover:text-white max-lg:inline-flex max-lg:min-h-11 max-lg:items-center max-lg:active:text-white"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold tracking-wider text-white uppercase">
            Hỗ trợ
          </h3>
          <ul className="space-y-2">
            {supportNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-white/70 transition-colors hover:text-white max-lg:inline-flex max-lg:min-h-11 max-lg:items-center max-lg:active:text-white"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold tracking-wider text-white uppercase">
            Liên hệ
          </h3>
          <ul className="space-y-2 text-sm text-white/70">
            <li>{contactInfo.name}</li>
            <li>Số tư vấn viên: {contactInfo.phone}</li>
            <li>Zalo: {contactInfo.zalo}</li>
            <li>Email: {contactInfo.email}</li>
            <li>Khu vực: {contactInfo.areas.join("; ")}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-4 text-center text-xs text-white/45 md:px-12">
        © {new Date().getFullYear()} {siteConfig.name}. {siteConfig.legalNote}
      </div>
    </footer>
  );
}
