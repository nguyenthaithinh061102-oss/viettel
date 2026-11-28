import type { Metadata } from "next";
import { BlurFade } from "@/components/landing/blur-fade";
import { ContactForm } from "@/components/landing/contact-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Liên hệ",
};

export default function ContactPage() {
  return (
    <div className="bg-background">
      <section className="border-b bg-[#0b1220] py-16 text-white">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <BlurFade>
            <h1 className="text-4xl font-semibold tracking-tight">Liên hệ</h1>
            <p className="mt-3 max-w-xl text-white/65">
              Form demo UI — chưa kết nối backend. Phù hợp static export.
            </p>
          </BlurFade>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <BlurFade>
          <Card>
            <CardHeader>
              <CardTitle>Gửi yêu cầu tư vấn</CardTitle>
              <CardDescription>
                Điền thông tin, đội ngũ sẽ liên hệ lại (demo).
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
        </BlurFade>

        <BlurFade delay={0.15}>
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold">Thông tin liên hệ</h2>
              <ul className="mt-4 space-y-2 text-muted-foreground">
                <li>Hotline: 1800 8098</li>
                <li>Email: support@viettel.vn</li>
                <li>Địa chỉ: Hà Nội, Việt Nam</li>
              </ul>
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Giờ hỗ trợ</CardTitle>
                <CardDescription>
                  Thứ 2 – Chủ nhật: 7:00 – 22:00
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </BlurFade>
      </section>
    </div>
  );
}
