"use client";

import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { useSiteSettings } from "@/components/site/package-edits-provider";

export function FloatingContact() {
  const settings = useSiteSettings();
  const tel = settings.phone.replace(/\s/g, "");
  const zalo = settings.zalo.replace(/\s/g, "");

  return (
    <div className="fixed right-4 bottom-4 z-40 hidden flex-col gap-2 md:right-6 md:bottom-6 md:flex">
      <Link
        href={`tel:${tel}`}
        className="flex size-12 items-center justify-center rounded-full bg-[#ee0033] text-white shadow-lg transition hover:bg-[#d4002d]"
        aria-label="Gọi tư vấn"
      >
        <Phone className="size-5" />
      </Link>
      <Link
        href={`https://zalo.me/${zalo}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex size-12 items-center justify-center rounded-full bg-[#0068ff] text-white shadow-lg transition hover:bg-[#0052cc]"
        aria-label="Chat Zalo"
      >
        <MessageCircle className="size-5" />
      </Link>
    </div>
  );
}
