import Link from "next/link";
import {
  Building2,
  Camera,
  MapPin,
  MonitorPlay,
  Phone,
  Wifi,
} from "lucide-react";

const actions = [
  { href: "/internet", label: "Internet", icon: Wifi },
  { href: "/truyen-hinh", label: "Truyền hình", icon: MonitorPlay },
  { href: "/camera", label: "Camera", icon: Camera },
  { href: "/internet#dn-nho", label: "Doanh nghiệp", icon: Building2 },
  { href: "/khu-vuc", label: "Khu vực", icon: MapPin },
  { href: "/lien-he", label: "Liên hệ", icon: Phone },
];

export function QuickActions() {
  return (
    <section className="bg-[#f5f6f8] pb-8">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-3 gap-3 rounded-2xl border bg-white p-4 shadow-sm sm:grid-cols-6 sm:gap-2 sm:p-5">
          {actions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="group flex flex-col items-center gap-2 rounded-xl px-2 py-3 text-center transition hover:bg-[#ee0033]/5"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-[#ee0033]/10 text-[#ee0033] transition group-hover:bg-[#ee0033] group-hover:text-white">
                <action.icon className="size-5" />
              </span>
              <span className="text-xs font-medium text-[#0b1220] sm:text-sm">
                {action.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
