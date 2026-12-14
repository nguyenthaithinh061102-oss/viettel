"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoutButton } from "@/components/auth/logout-button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { primaryNav, supportNav } from "@/lib/data";
import { cn } from "@/lib/utils";

type SiteMobileNavProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tel: string;
  phone: string;
  user: boolean;
  showAdmin: boolean;
};

/** Loaded on demand so @base-ui/dialog stays off the first paint path. */
export function SiteMobileNav({
  open,
  onOpenChange,
  tel,
  phone,
  user,
  showAdmin,
}: SiteMobileNavProps) {
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-[min(20rem,calc(100vw-1.5rem))]"
      >
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <nav
          id="site-mobile-nav"
          className="mt-4 flex flex-col gap-6 px-4 pb-4"
        >
          <div className="flex flex-col gap-2">
            <p className="mb-1 px-3 text-xs font-semibold tracking-wider text-body uppercase">
              Dịch vụ chính
            </p>
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => onOpenChange(false)}
                className={cn(
                  "flex min-h-11 items-center rounded-md px-3 text-base active:bg-brand-soft",
                  pathname === item.href
                    ? "bg-brand-soft font-medium text-brand"
                    : "hover:bg-brand-soft"
                )}
              >
                {item.title}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <p className="mb-1 px-3 text-xs font-semibold tracking-wider text-body uppercase">
              Hỗ trợ
            </p>
            {supportNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => onOpenChange(false)}
                className={cn(
                  "flex min-h-11 items-center rounded-md px-3 text-base active:bg-brand-soft",
                  pathname === item.href
                    ? "bg-brand-soft font-medium text-brand"
                    : "hover:bg-brand-soft"
                )}
              >
                {item.title}
              </Link>
            ))}
          </div>
          <Link
            href={`tel:${tel}`}
            onClick={() => onOpenChange(false)}
            className="flex min-h-11 items-center rounded-md bg-brand px-3 text-base font-semibold text-white active:bg-brand-hover"
          >
            Gọi {phone}
          </Link>
          {user ? (
            <div className="flex flex-col gap-1 px-3 pt-1">
              {showAdmin ? (
                <Link
                  href="/admin"
                  onClick={() => onOpenChange(false)}
                  className="flex min-h-11 items-center rounded-md px-3 text-base font-medium text-brand hover:bg-brand-soft active:bg-brand-soft"
                >
                  Quản trị
                </Link>
              ) : null}
              <LogoutButton className="w-full" redirectTo="/login" />
            </div>
          ) : (
            <div className="flex flex-col gap-2 border-t border-line pt-3">
              <Link
                href="/login"
                onClick={() => onOpenChange(false)}
                className="flex min-h-11 items-center rounded-md px-3 text-base hover:bg-brand-soft active:bg-brand-soft"
              >
                Đăng nhập
              </Link>
              <Link
                href="/register"
                onClick={() => onOpenChange(false)}
                className="flex min-h-11 items-center rounded-md px-3 text-base font-medium text-brand hover:bg-brand-soft active:bg-brand-soft"
              >
                Đăng ký
              </Link>
            </div>
          )}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
