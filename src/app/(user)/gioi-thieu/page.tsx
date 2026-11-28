import type { Metadata } from "next";
import { BlurFade } from "@/components/landing/blur-fade";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Giới thiệu",
};

const values = [
  {
    title: "Tầm nhìn",
    description:
      "Trở thành tập đoàn công nghệ viễn thông hàng đầu khu vực, mang kết nối số đến mọi người.",
  },
  {
    title: "Sứ mệnh",
    description:
      "Cung cấp dịch vụ ổn định, giá trị và trải nghiệm khách hàng xuất sắc trên mọi điểm chạm.",
  },
  {
    title: "Giá trị cốt lõi",
    description:
      "Đổi mới, trách nhiệm xã hội và tinh thần tiên phong trong chuyển đổi số.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-background">
      <section className="border-b bg-[#0b1220] py-16 text-white">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <BlurFade>
            <p className="text-sm font-medium tracking-[0.2em] text-[#ff4d6d] uppercase">
              Về chúng tôi
            </p>
            <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight">
              Viettel — đồng hành chuyển đổi số
            </h1>
            <p className="mt-4 max-w-2xl text-white/65">
              Website demo UI tĩnh, minh họa cấu trúc User/Admin với Next.js
              static export.
            </p>
          </BlurFade>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-4 md:grid-cols-3">
          {values.map((item, index) => (
            <BlurFade key={item.title} delay={0.1 * (index + 1)}>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
              </Card>
            </BlurFade>
          ))}
        </div>
      </section>
    </div>
  );
}
