"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NewLeadCount } from "@/components/admin/new-lead-count";
import { adminNav } from "@/lib/data";
import { cn } from "@/lib/utils";

export function AdminMobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="flex h-14 items-center justify-between border-b border-[#ee0033]/12 bg-[#fff7f8] px-4 md:hidden">
      <div className="flex items-center gap-2">
        <span className="flex size-6 items-center justify-center rounded-md bg-[#ee0033] text-[10px] font-bold text-white">
          V
        </span>
        <span className="font-semibold">Bảng quản trị</span>
      </div>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger render={<Button variant="ghost" size="icon" />}>
          <Menu className="size-5" />
          <span className="sr-only">Mở menu admin</span>
        </SheetTrigger>
        <SheetContent side="left" className="w-[280px] bg-[#fff7f8]">
          <SheetHeader>
            <SheetTitle>Bảng quản trị</SheetTitle>
          </SheetHeader>
          <nav className="mt-4 flex flex-col gap-1 px-4">
            {adminNav.map((item) => {
              const active =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-2 rounded-md px-3 py-2 text-sm",
                    active
                      ? "bg-[#ee0033]/10 font-medium text-[#c4002a]"
                      : "hover:bg-[#ee0033]/6"
                  )}
                >
                  <span className="truncate">{item.title}</span>
                  {item.href === "/admin/leads" ? <NewLeadCount /> : null}
                </Link>
              );
            })}
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2 text-sm hover:bg-[#ee0033]/6"
            >
              Về trang chủ
            </Link>
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}
