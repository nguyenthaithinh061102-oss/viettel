"use client";

import Link from "next/link";
import { useSiteSettings } from "@/components/site/package-edits-provider";
import { contactInfo } from "@/lib/content";
import { userNav } from "@/lib/data";

export function SiteFooter() {
  const settings = useSiteSettings();
  const tel = settings.phone.replace(/\s/g, "");
  const zalo = settings.zalo.replace(/\s/g, "");

  return (
    <footer className="border-t border-white/10 bg-[#070b14] text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-md bg-[#ee0033] text-sm font-bold">
              V
            </span>
            <span className="text-lg font-semibold">{settings.siteName}</span>
          </div>
          <p className="text-sm leading-relaxed text-white/60">
            Tư vấn và lắp đặt Internet, Truyền hình, Camera Viettel tại khu vực
            phụ trách. Báo giá rõ ràng, hỗ trợ sau bán hàng.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/40">
            Điều hướng
          </h3>
          <ul className="space-y-2">
            {userNav.map((item) => (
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
