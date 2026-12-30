"use client";

import Image from "next/image";
import Link from "next/link";
import { usePublicContact } from "@/components/site/package-edits-provider";
import { aboutNav, policyNav } from "@/lib/content/legal-pages";
import { serviceNav, supportNav } from "@/lib/data";
import { siteConfig } from "@/lib/seo/config";

const linkClass =
  "text-sm text-white/85 transition-colors hover:text-white max-lg:inline-flex max-lg:min-h-10 max-lg:items-center max-lg:active:text-white";

export function SiteFooter() {
  const contactInfo = usePublicContact();
  const tel = contactInfo.phone.replace(/\s/g, "");

  return (
    <footer className="border-t border-white/10 bg-[#14181f] text-white max-lg:pb-[calc(4.5rem+env(safe-area-inset-bottom))]">
      <div className="mx-auto w-full max-w-[1264px] px-5 py-10 md:px-12 md:py-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.55fr)_repeat(3,minmax(0,0.85fr))_minmax(0,1.2fr)] lg:gap-x-12 xl:gap-x-16">
          <div className="lg:pr-4">
            <div className="mb-3">
              <Image
                src="/brand/viettel-wordmark.webp"
                alt="Lắp mạng Viettel"
                width={150}
                height={32}
                className="h-8 w-auto"
              />
              <p className="mt-1.5 text-[11px] leading-snug text-white/70">
                {siteConfig.partnerTagline}
              </p>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/85">
              Internet, Truyền hình, Camera - nhận đăng ký lắp đặt trên toàn
              quốc, kiểm tra phủ sóng theo địa chỉ.
            </p>
            <div className="mt-5 max-w-md space-y-2 text-xs leading-relaxed text-white/70">
              <h3 className="text-sm font-semibold text-white">
                {siteConfig.commitment.title}
              </h3>
              {siteConfig.commitment.paragraphs.map((text) => (
                <p key={text} className="wrap-break-word">
                  {text}
                </p>
              ))}
              <ul className="list-disc space-y-1 pl-4">
                {siteConfig.commitment.items.map((item) => (
                  <li key={item.label}>
                    <span className="font-semibold text-white/85">
                      {item.label}:
                    </span>{" "}
                    {item.value}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-4 md:gap-x-6 lg:contents">
            <div>
              <h3 className="mb-3 text-sm font-semibold tracking-wider text-white uppercase">
                Dịch vụ
              </h3>
              <ul className="space-y-1.5 md:space-y-2.5">
                {serviceNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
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
              <ul className="space-y-1.5 md:space-y-2.5">
                {aboutNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.title}
                    </Link>
                  </li>
                ))}
                {supportNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 text-sm font-semibold tracking-wider text-white uppercase">
                Chính sách
              </h3>
              <ul className="space-y-1.5 md:space-y-2.5">
                {policyNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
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
              <ul className="space-y-1.5 text-sm text-white/85 md:space-y-2.5">
                <li>{contactInfo.name}</li>
                <li>
                  <a
                    href={`tel:${tel}`}
                    className="transition-colors hover:text-white max-md:inline-flex max-md:min-h-10 max-md:items-center"
                  >
                    Số tư vấn viên: {contactInfo.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`https://zalo.me/${contactInfo.zalo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-white max-md:inline-flex max-md:min-h-10 max-md:items-center"
                  >
                    Zalo: {contactInfo.zalo}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="break-all transition-colors hover:text-white max-md:inline-flex max-md:min-h-10 max-md:items-center"
                  >
                    Email: {contactInfo.email}
                  </a>
                </li>
                <li className="leading-relaxed">
                  Khu vực: {contactInfo.areas.join("; ")}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs leading-relaxed text-white/70 md:px-12">
        © {new Date().getFullYear()} {siteConfig.name}
      </div>
    </footer>
  );
}
