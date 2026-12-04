"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { useSiteSettings } from "@/components/site/package-edits-provider";
import { Button } from "@/components/ui/button";
import { contactInfo } from "@/lib/content";

type ContactCtaProps = {
  title?: string;
  description?: string;
};

export function ContactCta({
  title = "Cần tư vấn lắp đặt?",
  description = "Gọi hoặc nhắn Zalo để kiểm tra phủ sóng và nhận báo giá trong ngày.",
}: ContactCtaProps) {
  const settings = useSiteSettings();
  const tel = settings.phone.replace(/\s/g, "");
  const zalo = settings.zalo.replace(/\s/g, "");

  return (
    <section className="border-t border-white/10 bg-[#0b1220] py-10 text-white sm:py-14">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="mb-2 text-[11px] font-semibold tracking-wide text-[#ff8aa3] uppercase">
            Hỗ trợ
          </p>
          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
            {title}
          </h2>
          <p className="mt-2 max-w-xl text-sm text-white/65 sm:text-base">
            {description}
          </p>
          <p className="mt-3 text-sm text-white/55">
            Phụ trách:{" "}
            <span className="font-medium text-white">{contactInfo.name}</span>
            {" · "}
            {settings.phone}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button
            nativeButton={false}
            render={<Link href={`tel:${tel}`} />}
            className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
          >
            <Phone className="size-4" />
            Gọi ngay
          </Button>
          <Button
            nativeButton={false}
            render={
              <Link
                href={`https://zalo.me/${zalo}`}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            variant="outline"
            className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
          >
            Chat Zalo
          </Button>
          <Button
            nativeButton={false}
            render={<Link href="/lien-he" />}
            className="bg-white text-[#0b1220] hover:bg-white/90"
          >
            Form tư vấn
          </Button>
        </div>
      </div>
    </section>
  );
}
