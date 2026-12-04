"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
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
import { primaryNav, supportNav } from "@/lib/data";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { user, loading } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b1220]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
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
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  pathname === item.href
                    ? "bg-white/10 text-white"
                    : "text-white/85 hover:bg-white/5 hover:text-white"
                )}
              >
                {item.title}
              </Link>
            ))}
          </div>

          <span aria-hidden className="mx-2 h-4 w-px bg-white/15" />

          <div className="flex items-center gap-0.5">
            {supportNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-2.5 py-2 text-sm transition-colors",
                  pathname === item.href
                    ? "text-white"
                    : "text-white/45 hover:bg-white/5 hover:text-white/80"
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
                "ml-1 rounded-md px-3 py-2 text-sm transition-colors",
                pathname === "/dashboard"
                  ? "bg-white/10 text-white"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              )}
            >
              Dashboard
            </Link>
          ) : null}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {!loading && user ? (
            <>
              <Button
                nativeButton={false}
                render={<Link href="/dashboard" />}
                variant="outline"
                className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                Tài khoản
              </Button>
              <LogoutButton
                className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
                redirectTo="/login"
              />
            </>
          ) : (
            <>
              <Button
                nativeButton={false}
                render={<Link href="/login" />}
                variant="outline"
                className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                Đăng nhập
              </Button>
              <Button
                nativeButton={false}
                render={<Link href="/register" />}
                className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
              >
                Đăng ký
              </Button>
            </>
          )}
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="text-white md:hidden"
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
                        ? "bg-muted font-medium"
                        : "hover:bg-muted"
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
                        ? "bg-muted font-medium"
                        : "hover:bg-muted"
                    )}
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
              {user ? (
                <>
                  <Link
                    href="/dashboard"
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-2 text-sm hover:bg-muted"
                  >
                    Dashboard
                  </Link>
                  <div className="px-3 pt-1">
                    <LogoutButton className="w-full" redirectTo="/login" />
                  </div>
                </>
              ) : (
                <div className="flex flex-col gap-1 border-t pt-3">
                  <Link
                    href="/login"
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-2 text-sm hover:bg-muted"
                  >
                    Đăng nhập
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-2 text-sm hover:bg-muted"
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
