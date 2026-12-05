import Link from "next/link";
import { serviceNav } from "@/lib/data";
import { cn } from "@/lib/utils";

type ServiceSiblingNavProps = {
  currentHref: "/internet" | "/truyen-hinh" | "/camera";
  className?: string;
};

export function ServiceSiblingNav({
  currentHref,
  className,
}: ServiceSiblingNavProps) {
  return (
    <div
      className={cn(
        "border-b bg-[#f5f6f8]",
        className
      )}
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-sm text-muted-foreground">
          Đây là{" "}
          <span className="font-medium text-[#0b1220]">1 trong 3 dịch vụ chính</span>
          . Xem thêm:
        </p>
        <nav className="flex flex-wrap gap-2">
          {serviceNav.map((item) => {
            const active = item.href === currentHref;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-sm transition max-md:inline-flex max-md:min-h-11 max-md:items-center max-md:active:bg-[#fff1f2]",
                  active
                    ? "bg-[#ee0033] font-medium text-white"
                    : "bg-white text-[#0b1220] ring-1 ring-[#0b1220]/10 hover:ring-[#ee0033]/40"
                )}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
