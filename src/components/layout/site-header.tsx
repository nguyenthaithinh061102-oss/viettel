"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/components/auth/auth-provider";
import { LogoutButton } from "@/components/auth/logout-button";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { contactInfo } from "@/lib/content";
import { primaryNav, supportNav } from "@/lib/data";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { user, loading } = useAuth();
  const tel = contactInfo.phone.replace(/\s/g, "");

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 shadow-[0_4px_18px_-12px_rgba(20,24,31,0.12)] backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1264px] items-center justify-between gap-3 px-5 md:px-12">
        <Link href="/" className="mr-2 flex shrink-0 items-center lg:mr-4">
          <Image
            src="/brand/viettel-wordmark.png"
            alt="Viettel"
            width={150}
            height={32}
            className="h-8 w-auto"
            priority
          />
        </Link>

        <nav className="hidden flex-1 items-center md:flex">
          <div className="flex items-center gap-0.5">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3 py-2 text-sm font-medium transition-colors",
                  pathname === item.href
                    ? "bg-brand-soft text-brand"
                    : "text-ink hover:bg-brand-soft hover:text-brand"
                )}
              >
                {item.title}
              </Link>
            ))}
          </div>

          <span aria-hidden className="mx-2 h-4 w-px bg-line" />

          <div className="flex items-center gap-0.5">
            {supportNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-2.5 py-2 text-sm transition-colors",
                  pathname === item.href
                    ? "font-medium text-brand"
                    : "text-body hover:bg-brand-soft hover:text-brand"
                )}
              >
                {item.title}
              </Link>
            ))}
          </div>

          {user ? (
            <Link
              href="/dashboard"
              className={cn(
                "ml-1 rounded-full px-3 py-2 text-sm transition-colors",
                pathname === "/dashboard"
                  ? "bg-brand-soft font-medium text-brand"
                  : "text-body hover:bg-brand-soft hover:text-brand"
              )}
            >
              Dashboard
            </Link>
          ) : null}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button
            nativeButton={false}
            render={<Link href={`tel:${tel}`} />}
            className="bg-brand text-white hover:bg-brand-hover"
          >
            <Phone className="size-4" />
            Gọi {contactInfo.phone}
          </Button>
          {!loading && user ? (
            <>
              <Button
                nativeButton={false}
                render={<Link href="/dashboard" />}
                variant="outline"
                className="border-line bg-white text-ink hover:border-brand/40 hover:bg-brand-soft hover:text-brand"
              >
                Tài khoản
              </Button>
              <LogoutButton
                className="border-line bg-white text-ink hover:border-brand/40 hover:bg-brand-soft hover:text-brand"
                redirectTo="/login"
              />
            </>
          ) : !loading ? (
            <Button
              nativeButton={false}
              render={<Link href="/login" />}
              variant="outline"
              className="border-line bg-white text-ink hover:border-brand/40 hover:bg-brand-soft hover:text-brand"
            >
              Đăng nhập
            </Button>
          ) : null}
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="text-ink hover:bg-brand-soft hover:text-brand md:hidden"
              />
            }
          >
            <Menu className="size-5" />
            <span className="sr-only">Mở menu</span>
          </SheetTrigger>
          <SheetContent side="right" className="w-[280px]">
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
            </SheetHeader>
            <nav className="mt-4 flex flex-col gap-4 px-4">
              <div>
                <p className="mb-1 px-3 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                  Dịch vụ chính
                </p>
                {primaryNav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-md px-3 py-2 text-sm",
                      pathname === item.href
                        ? "bg-brand-soft font-medium text-brand"
                        : "hover:bg-brand-soft"
                    )}
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
              <div>
                <p className="mb-1 px-3 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                  Hỗ trợ
                </p>
                {supportNav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-md px-3 py-2 text-sm",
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
                onClick={() => setOpen(false)}
                className="rounded-md bg-brand px-3 py-2 text-sm font-semibold text-white"
              >
                Gọi {contactInfo.phone}
              </Link>
              {user ? (
                <>
                  <Link
                    href="/dashboard"
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-2 text-sm hover:bg-brand-soft"
                  >
                    Dashboard
                  </Link>
                  <div className="px-3 pt-1">
                    <LogoutButton className="w-full" redirectTo="/login" />
                  </div>
                </>
              ) : (
                <div className="flex flex-col gap-1 border-t border-line pt-3">
                  <Link
                    href="/login"
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-2 text-sm hover:bg-brand-soft"
                  >
                    Đăng nhập
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-2 text-sm font-medium text-brand hover:bg-brand-soft"
                  >
                    Đăng ký
                  </Link>
                </div>
              )}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
