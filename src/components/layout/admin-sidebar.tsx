"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Settings,
  Users,
  ArrowLeft,
  ClipboardList,
  Wifi,
  Tag,
  FileText,
  Boxes,
} from "lucide-react";
import { NewLeadCount } from "@/components/admin/new-lead-count";
import { adminNav } from "@/lib/data";
import { cn } from "@/lib/utils";

const icons = {
  "/admin": LayoutDashboard,
  "/admin/users": Users,
  "/admin/leads": ClipboardList,
  "/admin/products": Boxes,
  "/admin/packages": Wifi,
  "/admin/promos": Tag,
  "/admin/posts": FileText,
  "/admin/settings": Settings,
} as const;

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-64 flex-col border-r border-[#ee0033]/15 bg-[#fff7f8] text-foreground">
      <div className="flex h-14 items-center gap-2 border-b border-[#ee0033]/12 px-4">
        <span className="flex size-7 items-center justify-center rounded-md bg-[#ee0033] text-xs font-bold text-white">
          V
        </span>
        <span className="font-semibold tracking-tight">Bảng quản trị</span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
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
                  ? "bg-[#ee0033]/10 font-medium text-[#c4002a]"
                  : "text-muted-foreground hover:bg-[#ee0033]/6 hover:text-foreground"
              )}
            >
              {Icon ? (
                <Icon
                  className={cn(
                    "size-4 shrink-0",
                    active ? "text-[#ee0033]" : undefined
                  )}
                />
              ) : null}
              <span className="truncate">{item.title}</span>
              {item.href === "/admin/leads" ? <NewLeadCount /> : null}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-[#ee0033]/12 p-3">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-[#ee0033]/6 hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Về trang chủ
        </Link>
      </div>
    </aside>
  );
}
