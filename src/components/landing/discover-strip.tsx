"use client";

import Link from "next/link";
import { useSiteSettings } from "@/components/site/package-edits-provider";

export function DiscoverStrip() {
  const settings = useSiteSettings();
  const tel = settings.phone.replace(/\s/g, "");
  const zalo = settings.zalo.replace(/\s/g, "");

  return (
    <section className="bg-[#f5f6f8] py-3">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white px-4 py-3 shadow-sm sm:px-5">
          <p className="text-sm text-muted-foreground">
            Miễn phí khảo sát tại địa bàn — gọi hotline hoặc chat Zalo để chốt
            gói phù hợp nhà bạn.
          </p>
          <div className="flex flex-wrap gap-3 text-sm">
            <Link
              href={`tel:${tel}`}
              className="font-medium text-[#0b1220] hover:text-[#ee0033]"
            >
              Gọi {settings.phone}
            </Link>
            <span className="text-border">|</span>
            <Link
              href={`https://zalo.me/${zalo}`}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-[#0b1220] hover:text-[#ee0033]"
            >
              Chat Zalo
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
