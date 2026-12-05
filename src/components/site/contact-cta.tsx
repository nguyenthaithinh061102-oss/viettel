"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { usePublicContact } from "@/components/site/package-edits-provider";
import { cn } from "@/lib/utils";

type ContactCtaProps = {
  title?: string;
  description?: string;
  /** `brand` = solid red band (homepage); `soft` = light gradient (service pages) */
  variant?: "soft" | "brand";
};

export function ContactCta({
  title = "Cần tư vấn lắp đặt?",
  description = "Gọi hoặc nhắn Zalo để kiểm tra phủ sóng và nhận báo giá trong ngày.",
  variant = "soft",
}: ContactCtaProps) {
  const contactInfo = usePublicContact();
  const tel = contactInfo.phone.replace(/\s/g, "");
  const isBrand = variant === "brand";

  return (
    <section
      className={cn(
        "relative overflow-hidden border-t py-12 sm:py-16",
        isBrand
          ? "border-[#ee0033] bg-[#ee0033] text-white"
          : "border-[#e3e5e9] bg-gradient-to-br from-[#fff5f5] via-white to-[#f5f6f8]"
      )}
    >
      {!isBrand ? (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute -top-16 right-0 size-56 rounded-full bg-[#ee0033]/10 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-20 left-8 size-48 rounded-full bg-[#ee0033]/10 blur-3xl"
          />
        </>
      ) : null}

      <div className="relative mx-auto flex w-full max-w-[1264px] flex-col gap-6 px-5 md:flex-row md:items-center md:justify-between md:px-12">
        <div>
          <p
            className={cn(
              "mb-2 text-base font-semibold tracking-wide uppercase",
              isBrand ? "text-white/80" : "text-[#ee0033]"
            )}
          >
            Hỗ trợ
          </p>
          <h2
            className={cn(
              "text-xl font-bold tracking-tight sm:text-2xl",
              isBrand ? "text-white" : "text-[#14181f]"
            )}
          >
            {title}
          </h2>
          <p
            className={cn(
              "mt-2 max-w-xl text-base",
              isBrand ? "text-white/90" : "text-[#4b5563]"
            )}
          >
            {description}
          </p>
          <p
            className={cn(
              "mt-3 text-sm max-md:text-base",
              isBrand ? "text-white/85" : "text-[#4b5563]"
            )}
          >
            Phụ trách:{" "}
            <span
              className={cn(
                "font-semibold",
                isBrand ? "text-white" : "text-[#14181f]"
              )}
            >
              {contactInfo.name}
            </span>
            {" · Số tư vấn viên: "}
            {contactInfo.phone}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href={`tel:${tel}`}
            className={cn(
              "inline-flex h-10 items-center justify-center gap-1.5 rounded-lg px-4 text-sm font-semibold transition",
              isBrand
                ? "bg-white text-[#ee0033] shadow-sm hover:bg-white/90"
                : "bg-[linear-gradient(180deg,#ee2a3a_0%,#ee0033_48%,#c8101e_100%)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_22px_-12px_rgba(238,0,51,0.55)] hover:brightness-[1.03]"
            )}
          >
            <Phone className="size-4" />
            Gọi ngay
          </Link>
          <Link
            href={`https://zalo.me/${contactInfo.zalo}`}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex h-10 items-center justify-center rounded-lg border px-4 text-sm font-semibold transition",
              isBrand
                ? "border-white/40 bg-transparent text-white hover:bg-white/10"
                : "border-[#e3e5e9] bg-white text-[#14181f] hover:border-[#ee0033]/40 hover:bg-[#fff5f5] hover:text-[#ee0033]"
            )}
          >
            Chat Zalo
          </Link>
          <Link
            href="/lien-he"
            className={cn(
              "inline-flex h-10 items-center justify-center rounded-lg px-4 text-sm font-semibold text-white transition",
              isBrand
                ? "bg-[#14181f] hover:bg-[#14181f]/90"
                : "bg-[#14181f] hover:bg-[#14181f]/90"
            )}
          >
            Form tư vấn
          </Link>
        </div>
      </div>
    </section>
  );
}
