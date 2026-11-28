import Link from "next/link";
import { userNav } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#070b14] text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-md bg-[#ee0033] text-sm font-bold">
              V
            </span>
            <span className="text-lg font-semibold">Viettel</span>
          </div>
          <p className="text-sm leading-relaxed text-white/60">
            Kết nối số — dịch vụ viễn thông, internet và giải pháp công nghệ cho
            mọi nhà và doanh nghiệp.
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
            <li>Hotline: 1800 8098</li>
            <li>Email: support@viettel.vn</li>
            <li>Hà Nội, Việt Nam</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Viettel. Demo UI — static export.
      </div>
    </footer>
  );
}
