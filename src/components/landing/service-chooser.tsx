import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cctv, MonitorPlay, Wifi } from "lucide-react";
import { BlurFade } from "@/components/landing/blur-fade";
import { SectionShell } from "@/components/landing/section-shell";
import { seedImages } from "@/lib/content/promo-images";

const services = [
  {
    href: "/internet",
    label: "Internet",
    blurb: "Fiber Wi‑Fi 6 / 7 cho nhà ở và doanh nghiệp — tốc độ rõ, lắp tận nơi.",
    image: seedImages.wifi6Modem,
    alt: "Modem Wi‑Fi 6 Viettel",
    icon: Wifi,
  },
  {
    href: "/truyen-hinh",
    label: "Truyền hình",
    blurb: "Kênh giải trí, thể thao, thiếu nhi trên TV360 — có combo Internet.",
    image: seedImages.tv360,
    alt: "Truyền hình TV360 Viettel",
    icon: MonitorPlay,
  },
  {
    href: "/camera",
    label: "Camera",
    blurb: "Giám sát Full HD, xem từ điện thoại, lưu Cloud theo nhu cầu.",
    image: seedImages.cameraIndoor,
    alt: "Camera trong nhà Viettel",
    icon: Cctv,
  },
] as const;

export function ServiceChooser() {
  return (
    <SectionShell id="dich-vu" tone="muted" band="main">
      <BlurFade>
        <h2 className="text-xl font-semibold tracking-tight text-[#0b1220] sm:text-3xl">
          Chọn đúng nhu cầu của bạn
        </h2>
        <p className="mt-1 max-w-2xl text-sm text-muted-foreground sm:mt-2 sm:text-base">
          Chỉ 3 dịch vụ. Mỗi dòng có bảng giá riêng — khu vực và tư vấn nằm ở
          phần hỗ trợ phía sau.
        </p>
      </BlurFade>

      <div className="mt-5 grid gap-3 sm:mt-7 sm:gap-4 md:grid-cols-3">
        {services.map((service, index) => (
          <BlurFade key={service.href} delay={0.07 * (index + 1)}>
            <Link
              href={service.href}
              className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-[#ee0033]/15 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(238,0,51,0.45)] hover:ring-[#ee0033]/35"
            >
              <div className="relative aspect-[5/4] overflow-hidden bg-gradient-to-br from-[#fff0f3] to-[#ffe9ef]">
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_55%,rgba(238,0,51,0.12),transparent_70%)]"
                />
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-contain p-6 transition duration-500 group-hover:scale-[1.04] sm:p-8"
                />
                <span className="absolute top-3 left-3 flex size-9 items-center justify-center rounded-xl bg-white text-[#ee0033] shadow-sm">
                  <service.icon className="size-4" />
                </span>
              </div>

              <div className="flex flex-1 flex-col border-t border-[#ee0033]/10 px-4 py-4 sm:px-5 sm:py-5">
                <h3 className="text-base font-semibold text-[#111] sm:text-xl">
                  {service.label}
                </h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[#666]">
                  {service.blurb}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#ee0033]">
                  Xem gói
                  <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </BlurFade>
        ))}
      </div>
    </SectionShell>
  );
}
