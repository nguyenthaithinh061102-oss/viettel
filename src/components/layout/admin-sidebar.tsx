"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Camera, Mail, Newspaper, Tv, Users, Wifi } from "lucide-react";
import { adminNav } from "@/lib/data";
import { cn } from "@/lib/utils";

const icons = {
  "/admin": Wifi,
  "/admin/truyen-hinh": Tv,
  "/admin/camera": Camera,
  "/admin/tin-tuc": Newspaper,
  "/admin/users": Users,
  "/admin/lien-he": Mail,
} as const;

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-64 flex-col border-r bg-sidebar text-sidebar-foreground">
      <div className="flex h-14 items-center gap-2 border-b px-4">
        <span className="flex size-7 items-center justify-center rounded-md bg-[#ee0033] text-xs font-bold text-white">
          V
        </span>
        <span className="font-semibold">Admin Panel</span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-3">
        {adminNav.map((item) => {
          const Icon = icons[item.href as keyof typeof icons];
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                active
                  ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
                  : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground"
              )}
            >
              {Icon ? <Icon className="size-4" /> : null}
              {item.title}
            </Link>
          );
        })}
      </nav>

      <div className="border-t p-3">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Về trang chủ
        </Link>
      </div>
    </aside>
  );
}
