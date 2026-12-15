"use client";

import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { usePublicContact } from "@/components/site/package-edits-provider";

export function FloatingContact() {
  const contactInfo = usePublicContact();
  const tel = contactInfo.phone.replace(/\s/g, "");

  return (
    <div className="fixed right-4 bottom-4 z-40 hidden flex-col gap-2 md:right-6 md:bottom-6 lg:flex">
      <Link
        href={`tel:${tel}`}
        className="flex size-12 items-center justify-center rounded-full bg-brand text-white shadow-lg transition hover:bg-brand-hover"
        aria-label="Gọi tư vấn"
      >
        <span className="cta-icon-phone inline-flex">
          <Phone className="size-5" aria-hidden />
        </span>
      </Link>
      <Link
        href={`https://zalo.me/${contactInfo.zalo}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex size-12 items-center justify-center rounded-full bg-[#0068ff] text-white shadow-lg transition hover:bg-[#0052cc]"
        aria-label="Chat Zalo"
      >
        <span className="cta-icon-zalo inline-flex">
          <MessageCircle className="size-5" aria-hidden />
        </span>
      </Link>
    </div>
  );
}
