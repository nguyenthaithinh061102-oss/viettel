import Image from "next/image";
import Link from "next/link";
import { contactInfo } from "@/lib/content";
import { serviceNav, supportNav } from "@/lib/data";

export function SiteFooter() {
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
            <li>{contactInfo.name}</li>
            <li>Hotline: {contactInfo.phone}</li>
            <li>Email: {contactInfo.email}</li>
            <li>Khu vực: {contactInfo.areas.join(", ")}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Viettel địa bàn — demo static export.
      </div>
    </footer>
  );
}
