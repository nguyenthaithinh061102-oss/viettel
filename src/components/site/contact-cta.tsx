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
          ? "border-brand bg-brand text-white"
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
              isBrand ? "text-white" : "text-brand"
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
              isBrand ? "text-white" : "text-body"
            )}
          >
            {description}
          </p>
          <p
            className={cn(
              "mt-3 text-sm max-md:text-base",
              isBrand ? "text-white" : "text-body"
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
                ? "bg-white text-brand shadow-sm hover:bg-white/90"
                : "bg-brand text-white shadow-sm hover:bg-brand-hover"
            )}
          >
            <Phone className="size-4" aria-hidden />
            Gọi ngay
          </Link>
          <Link
            href={`https://zalo.me/${contactInfo.zalo}`}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex h-10 items-center justify-center rounded-lg border px-4 text-sm font-semibold transition",
              isBrand
                ? "border-white bg-transparent text-white hover:bg-white/15"
                : "border-[#e3e5e9] bg-white text-[#14181f] hover:border-brand/40 hover:bg-brand-soft hover:text-brand"
            )}
          >
            Chat Zalo
          </Link>
          <Link
            href="/lien-he"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-[#14181f] px-4 text-sm font-semibold text-white transition hover:bg-[#14181f]/90"
          >
            Form tư vấn
          </Link>
        </div>
      </div>
    </section>
  );
}
