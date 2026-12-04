"use client";

import Link from "next/link";
import { useAdminAccess } from "@/components/admin/admin-access";
import { ClipboardList, FileText, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const actions = [
  {
    title: "Thêm gói cước",
    description: "Tạo gói mới với giá và ưu đãi",
    href: "/admin/packages/new",
    icon: Wifi,
  },
  {
    title: "Thêm bài viết",
    description: "Đăng hướng dẫn hoặc tin ưu đãi",
    href: "/admin/posts/new",
    icon: FileText,
  },
  {
    title: "Xem khách mới",
    description: "Danh sách yêu cầu tư vấn",
    href: "/admin/leads",
    icon: ClipboardList,
  },
];

export function DashboardQuickActions() {
  const { canEdit } = useAdminAccess();
  const visible = canEdit
    ? actions
    : actions.filter((action) => action.href === "/admin/leads");

  return (
    <Card className="border-transparent bg-white/80 ring-[#ee0033]/10">
      <CardHeader>
        <CardTitle>Thao tác nhanh</CardTitle>
        <CardDescription>
          Các việc thường dùng khi quản trị nội dung.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3 sm:grid-cols-3">
        {visible.map((action) => (
          <Button
            key={action.href}
            variant="outline"
            className="h-auto flex-col items-start gap-1 px-3 py-3 text-left whitespace-normal"
            nativeButton={false}
            render={<Link href={action.href} />}
          >
            <span className="flex items-center gap-2 font-medium">
              <action.icon className="size-4 shrink-0" />
              {action.title}
            </span>
            <span className="text-xs font-normal text-muted-foreground">
              {action.description}
            </span>
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}
