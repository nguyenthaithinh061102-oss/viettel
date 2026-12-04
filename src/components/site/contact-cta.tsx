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
    <section className="relative overflow-hidden border-t border-[#ee0033]/10 bg-gradient-to-br from-[#fff7f8] via-white to-[#ffe9ef] py-10 sm:py-14">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-16 right-0 size-56 rounded-full bg-[#ee0033]/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 left-8 size-48 rounded-full bg-[#ff8aa3]/20 blur-3xl"
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="mb-2 text-[11px] font-semibold tracking-wide text-[#ee0033] uppercase">
            Hỗ trợ
          </p>
          <h2 className="text-xl font-bold tracking-tight text-[#111] sm:text-2xl">
            {title}
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[#555] sm:text-base">
            {description}
          </p>
          <p className="mt-3 text-sm text-[#666]">
            Phụ trách:{" "}
            <span className="font-semibold text-[#111]">{contactInfo.name}</span>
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
            className="border-[#ee0033]/30 bg-white text-[#333] hover:border-[#ee0033]/50 hover:bg-[#fff7f8] hover:text-[#ee0033]"
          >
            Chat Zalo
          </Button>
          <Button
            nativeButton={false}
            render={<Link href="/lien-he" />}
            className="bg-[#111] text-white hover:bg-[#333]"
          >
            Form tư vấn
          </Button>
        </div>
      </div>
    </section>
  );
}
