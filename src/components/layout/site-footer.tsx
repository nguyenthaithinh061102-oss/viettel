"use client";

import Image from "next/image";
import Link from "next/link";
import { useSiteSettings } from "@/components/site/package-edits-provider";
import { contactInfo } from "@/lib/content";
import { serviceNav, supportNav } from "@/lib/data";

export function SiteFooter() {
  const settings = useSiteSettings();
  const tel = settings.phone.replace(/\s/g, "");
  const zalo = settings.zalo.replace(/\s/g, "");

  return (
    <footer className="border-t border-white/10 bg-[#070b14] text-white">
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
          <p className="text-sm leading-relaxed text-white/60">
            3 dịch vụ chính: Internet, Truyền hình, Camera — lắp đặt tận nơi tại
            khu vực phụ trách.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/40">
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
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/40">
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
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/40">
            Liên hệ
          </h3>
          <ul className="space-y-2 text-sm text-white/70">
            <li>
              Hotline:{" "}
              <a href={`tel:${tel}`} className="hover:text-white">
                {settings.phone}
              </a>
            </li>
            {zalo ? (
              <li>
                Zalo:{" "}
                <a
                  href={`https://zalo.me/${zalo}`}
                  className="hover:text-white"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {settings.zalo}
                </a>
              </li>
            ) : null}
            {settings.email ? <li>Email: {settings.email}</li> : null}
            {settings.address ? <li>Địa chỉ: {settings.address}</li> : null}
            <li>Khu vực: {contactInfo.areas.join(", ")}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/40">
        © {new Date().getFullYear()} {settings.siteName}
      </div>
    </footer>
  );
}
