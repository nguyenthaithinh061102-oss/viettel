import Link from "next/link";
import { contactInfo } from "@/lib/content";

export function DiscoverStrip() {
  const tel = contactInfo.phone.replace(/\s/g, "");

  return (
    <div className="border-b border-[#0b1220]/10 bg-white py-2.5">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-4 text-sm sm:px-6">
        <p className="text-muted-foreground">
          <span className="font-medium text-[#0b1220]">Hỗ trợ nhanh:</span> miễn
          phí khảo sát tại địa bàn
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href={`tel:${tel}`}
            className="font-medium text-[#ee0033] hover:text-[#d4002d]"
          >
            Gọi {contactInfo.phone}
          </Link>
          <span className="text-[#0b1220]/20">|</span>
          <Link
            href={`https://zalo.me/${contactInfo.zalo}`}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-[#0b1220] hover:text-[#ee0033]"
          >
            Chat Zalo
          </Link>
        </div>
      </div>
    </div>
  );
}
