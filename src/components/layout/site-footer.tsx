import Image from "next/image";
import Link from "next/link";
import { contactInfo } from "@/lib/content";
import { serviceNav, supportNav } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#ee0033]/10 bg-gradient-to-br from-[#fff7f8] via-white to-[#ffe9ef] text-[#333]">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="mb-3">
            <Image
              src="/brand/viettel-wordmark.png"
              alt="Viettel"
              width={150}
              height={32}
              className="h-8 w-auto"
            />
          </div>
          <p className="text-sm leading-relaxed text-[#666]">
            3 dịch vụ chính: Internet, Truyền hình, Camera — lắp đặt tận nơi tại
            khu vực phụ trách.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold tracking-wider text-[#ee0033] uppercase">
            Dịch vụ
          </h3>
          <ul className="space-y-2">
            {serviceNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-[#555] transition-colors hover:text-[#ee0033]"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold tracking-wider text-[#ee0033] uppercase">
            Hỗ trợ
          </h3>
          <ul className="space-y-2">
            {supportNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-[#555] transition-colors hover:text-[#ee0033]"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold tracking-wider text-[#ee0033] uppercase">
            Liên hệ
          </h3>
          <ul className="space-y-2 text-sm text-[#555]">
            <li>{contactInfo.name}</li>
            <li>Hotline: {contactInfo.phone}</li>
            <li>Email: {contactInfo.email}</li>
            <li>Khu vực: {contactInfo.areas.join(", ")}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#ee0033]/10 py-4 text-center text-xs text-[#888]">
        © {new Date().getFullYear()} Viettel địa bàn — demo static export.
      </div>
    </footer>
  );
}
