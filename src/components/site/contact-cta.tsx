import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contactInfo } from "@/lib/content";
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
  const tel = contactInfo.phone.replace(/\s/g, "");
  const isBrand = variant === "brand";

  return (
    <section
      className={cn(
        "relative overflow-hidden border-t py-12 sm:py-16",
        isBrand
          ? "border-brand bg-brand text-white"
          : "border-line bg-gradient-to-br from-brand-soft via-white to-surface"
      )}
    >
      {!isBrand ? (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute -top-16 right-0 size-56 rounded-full bg-brand/10 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-20 left-8 size-48 rounded-full bg-brand/10 blur-3xl"
          />
        </>
      ) : null}

      <div className="relative mx-auto flex w-full max-w-[1264px] flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between md:px-12">
        <div>
          <p
            className={cn(
              "mb-2 text-[11px] font-semibold tracking-wide uppercase",
              isBrand ? "text-white/80" : "text-brand"
            )}
          >
            Hỗ trợ
          </p>
          <h2
            className={cn(
              "text-xl font-bold tracking-tight sm:text-2xl",
              isBrand ? "text-white" : "text-ink"
            )}
          >
            {title}
          </h2>
          <p
            className={cn(
              "mt-2 max-w-xl text-sm sm:text-base",
              isBrand ? "text-white/90" : "text-body"
            )}
          >
            {description}
          </p>
          <p
            className={cn(
              "mt-3 text-sm",
              isBrand ? "text-white/85" : "text-body"
            )}
          >
            Phụ trách:{" "}
            <span
              className={cn(
                "font-semibold",
                isBrand ? "text-white" : "text-ink"
              )}
            >
              {contactInfo.name}
            </span>
            {" · Số tư vấn viên: "}
            {contactInfo.phone}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button
            nativeButton={false}
            render={<Link href={`tel:${tel}`} />}
            className={
              isBrand
                ? "bg-white text-brand hover:bg-white/90"
                : "bg-brand text-white hover:bg-brand-hover"
            }
          >
            <Phone className="size-4" />
            Gọi ngay
          </Button>
          <Button
            nativeButton={false}
            render={
              <Link
                href={`https://zalo.me/${contactInfo.zalo}`}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            variant="outline"
            className={
              isBrand
                ? "border-white/40 bg-transparent text-white hover:bg-white/10"
                : "border-line bg-white text-ink hover:border-brand/40 hover:bg-brand-soft hover:text-brand"
            }
          >
            Chat Zalo
          </Button>
          <Button
            nativeButton={false}
            render={<Link href="/lien-he" />}
            className={
              isBrand
                ? "bg-ink text-white hover:bg-ink/90"
                : "bg-ink text-white hover:bg-ink/90"
            }
          >
            Form tư vấn
          </Button>
        </div>
      </div>
    </section>
  );
}
