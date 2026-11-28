import { BlurFade } from "@/components/landing/blur-fade";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Globe, Radio, Shield, Zap } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Tốc độ cao",
    description: "Hạ tầng cáp quang và 5G phủ rộng, kết nối ổn định mọi lúc.",
  },
  {
    icon: Shield,
    title: "An toàn tin cậy",
    description: "Bảo mật đa lớp, giám sát liên tục cho cá nhân và doanh nghiệp.",
  },
  {
    icon: Globe,
    title: "Phủ sóng toàn quốc",
    description: "Mạng lưới rộng khắp, sẵn sàng phục vụ mọi địa phương.",
  },
  {
    icon: Radio,
    title: "Công nghệ mới",
    description: "IoT, Cloud và AI tích hợp trong hệ sinh thái dịch vụ số.",
  },
];

export function FeatureGrid() {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <BlurFade>
          <h2 className="text-3xl font-semibold tracking-tight">
            Vì sao chọn Viettel
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Nền tảng số đồng bộ — từ kết nối đến giải pháp vận hành.
          </p>
        </BlurFade>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <BlurFade key={feature.title} delay={0.08 * (index + 1)}>
              <Card className="h-full transition-transform duration-300 hover:-translate-y-1">
                <CardHeader>
                  <feature.icon className="mb-2 size-5 text-[#ee0033]" />
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
