"use client";

import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { usePublicContact } from "@/components/site/package-edits-provider";

export function StickyContactBar() {
  const contactInfo = usePublicContact();
  const tel = contactInfo.phone.replace(/\s/g, "");

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:px-6 md:pb-5"
      role="complementary"
      aria-label="Liên hệ nhanh"
    >
      <div className="pointer-events-auto flex w-full max-w-md items-center gap-2 rounded-xl border border-line bg-white/95 p-1.5 shadow-[0_8px_30px_-12px_rgba(20,24,31,0.28)] backdrop-blur-md md:max-w-fit md:gap-3 md:rounded-full md:py-1.5 md:pr-1.5 md:pl-4">
        <div className="hidden min-w-0 flex-col md:flex">
          <span className="text-[11px] font-medium tracking-wide text-body uppercase">
            Tư vấn miễn phí
          </span>
          <a
            href={`tel:${tel}`}
            className="truncate text-sm font-semibold text-ink tabular-nums transition-colors hover:text-brand"
          >
            {contactInfo.phone}
          </a>
        </div>

        <span
          aria-hidden
          className="hidden h-7 w-px shrink-0 bg-line md:block"
        />

        <Link
          href={`tel:${tel}`}
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-brand px-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover md:flex-none md:rounded-full md:px-4"
        >
          <span className="cta-icon-phone inline-flex shrink-0">
            <Phone className="size-4" aria-hidden />
          </span>
          Gọi ngay
        </Link>

        <Link
          href={`https://zalo.me/${contactInfo.zalo}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-[#0068ff]/25 bg-[#0068ff]/08 px-3.5 text-sm font-semibold text-[#0052cc] transition-colors hover:border-[#0068ff]/40 hover:bg-[#0068ff]/14 md:flex-none md:rounded-full md:px-4"
        >
          <span className="cta-icon-zalo inline-flex shrink-0">
            <MessageCircle className="size-4" aria-hidden />
          </span>
          Nhắn Zalo
        </Link>
      </div>
    </div>
  );
}
