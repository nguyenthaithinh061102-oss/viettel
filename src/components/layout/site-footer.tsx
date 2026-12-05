"use client";

import Image from "next/image";
import Link from "next/link";
import { usePublicContact } from "@/components/site/package-edits-provider";
import { serviceNav, supportNav } from "@/lib/data";
import { siteConfig } from "@/lib/seo/config";

export function SiteFooter() {
  const contactInfo = usePublicContact();
  return (
    <footer className="border-t border-white/10 bg-[#14181f] text-white">
      <div className="mx-auto grid w-full max-w-[1264px] gap-x-10 gap-y-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.15fr)_auto_auto_minmax(22rem,1.7fr)] lg:px-12">
        <div className="md:col-span-1">
          <div className="mb-3">
            <Image
              src="/brand/viettel-wordmark.png"
              alt="Lắp đặt Viettel địa bàn"
              width={150}
              height={32}
              className="h-8 w-auto"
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
                  className="text-sm text-white/70 transition-colors hover:text-white"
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
                  className="text-sm text-white/70 transition-colors hover:text-white"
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
            <li className="whitespace-nowrap">Email: {contactInfo.email}</li>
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
