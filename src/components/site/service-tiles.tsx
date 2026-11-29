import Link from "next/link";
import { ArrowRight, Building2, Camera, MonitorPlay, Wifi } from "lucide-react";
import { BlurFade } from "@/components/landing/blur-fade";

const services = [
  {
    href: "/internet",
    title: "Internet",
    description:
      "Wi-Fi 6 xã/ngoại thành, Modem Wi-Fi 7 siêu tốc 1–2 Gbps cho hộ gia đình.",
    icon: Wifi,
  },
  {
    href: "/truyen-hinh",
    title: "Truyền hình",
    description:
      "Internet tốc độ cao kèm truyền hình số, kênh giải trí và thể thao.",
    icon: MonitorPlay,
  },
  {
    href: "/camera",
    title: "Camera",
    description:
      "Camera giám sát Cloud, xem từ điện thoại, lắp tận nơi theo khảo sát.",
    icon: Camera,
  },
  {
    href: "/internet#dn-nho",
    title: "Khách hàng doanh nghiệp",
    description:
      "FTTH DN: PRO, MESHPRO, VIP, F-series — IP động / IP tĩnh theo nhu cầu.",
    icon: Building2,
  },
];

export function ServiceTiles() {
  return (
    <section className="border-t py-14 sm:py-16">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <BlurFade>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Sản phẩm dịch vụ đa dạng
          </h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Chọn nhóm dịch vụ phù hợp — xem giá cước, ưu đãi và đăng ký tư vấn.
          </p>
        </BlurFade>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <BlurFade key={service.href} delay={0.06 * (index + 1)}>
              <Link
                href={service.href}
                className="group flex h-full flex-col rounded-2xl border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#ee0033]/40 hover:shadow-md"
              >
                <span className="mb-4 flex size-11 items-center justify-center rounded-full bg-[#ee0033]/10 text-[#ee0033]">
                  <service.icon className="size-5" />
                </span>
                <h3 className="text-lg font-semibold tracking-tight">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#ee0033]">
                  Xem chi tiết
                  <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
