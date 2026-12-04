"use client";

import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { useSiteSettings } from "@/components/site/package-edits-provider";

export function StickyContactBar() {
  const settings = useSiteSettings();
  const tel = settings.phone.replace(/\s/g, "");
  const zalo = settings.zalo.replace(/\s/g, "");

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-white/95 backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-3 gap-1 px-2 py-2 safe-area-pb">
        <Link
          href={`tel:${tel}`}
          className="flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-lg px-1 text-[#0b1220] hover:bg-muted"
        >
          <Phone className="size-4 text-[#ee0033]" />
          <span className="text-[11px] font-medium">Gọi</span>
        </Link>
        <Link
          href={`https://zalo.me/${zalo}`}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-lg px-1 text-[#0b1220] hover:bg-muted"
        >
          <MessageCircle className="size-4 text-[#ee0033]" />
          <span className="text-[11px] font-medium">Zalo</span>
        </Link>
        <Link
          href="/lien-he"
          className="flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-lg bg-[#ee0033] px-1 text-white hover:bg-[#d4002d]"
        >
          <span className="text-[11px] font-semibold">Tư vấn</span>
        </Link>
      </div>
    </div>
  );
}
