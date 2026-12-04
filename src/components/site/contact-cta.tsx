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
    <section className="border-t bg-muted/40 py-14">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
          <p className="mt-2 max-w-xl text-muted-foreground">{description}</p>
          <p className="mt-3 text-sm">
            <span className="text-muted-foreground">Phụ trách: </span>
            <span className="font-medium">{contactInfo.name}</span>
            <span className="text-muted-foreground"> · {settings.phone}</span>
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
          >
            Chat Zalo
          </Button>
          <Button
            nativeButton={false}
            render={<Link href="/lien-he" />}
            variant="secondary"
          >
            Form tư vấn
          </Button>
        </div>
      </div>
    </section>
  );
}
