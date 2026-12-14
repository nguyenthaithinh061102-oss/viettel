"use client";

import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { usePublicContact } from "@/components/site/package-edits-provider";

export function StickyContactBar() {
  const contactInfo = usePublicContact();
  const tel = contactInfo.phone.replace(/\s/g, "");

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-white/95 backdrop-blur lg:hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-3 gap-2 px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <Link
          href={`tel:${tel}`}
          className="flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-lg px-1 text-[#0b1220] hover:bg-muted active:bg-muted"
        >
          <Phone className="size-4 text-brand" aria-hidden />
          <span className="text-xs font-medium">Gọi</span>
        </Link>
        <Link
          href={`https://zalo.me/${contactInfo.zalo}`}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-lg px-1 text-[#0b1220] hover:bg-muted active:bg-muted"
        >
          <MessageCircle className="size-4 text-brand" aria-hidden />
          <span className="text-xs font-medium">Zalo</span>
        </Link>
        <Link
          href="/lien-he"
          className="flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-lg bg-[#ee0033] px-1 text-white hover:bg-brand-hover active:bg-brand-hover"
        >
          <span className="text-xs font-semibold">Tư vấn</span>
        </Link>
      </div>
    </div>
  );
}
