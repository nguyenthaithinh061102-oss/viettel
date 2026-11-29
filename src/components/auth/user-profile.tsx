"use client";

import { useAuth } from "@/components/auth/auth-provider";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function UserProfile() {
  const { user } = useAuth();

  if (!user) return null;

  const createdAt = user.created_at
    ? new Date(user.created_at).toLocaleString("vi-VN")
    : "—";

  return (
    <Card>
      <CardHeader>
        <CardTitle>Hồ sơ người dùng</CardTitle>
        <CardDescription>
          Thông tin từ Supabase Auth (client-side).
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-muted-foreground">Email</span>
          <span className="font-medium">{user.email}</span>
          {user.email_confirmed_at ? (
            <Badge>Đã xác nhận</Badge>
          ) : (
            <Badge variant="secondary">Chưa xác nhận</Badge>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="text-muted-foreground">Số điện thoại</span>
          <span className="font-medium">
            {typeof user.user_metadata?.phone === "string" &&
            user.user_metadata.phone
              ? user.user_metadata.phone
              : "—"}
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="text-muted-foreground">User ID</span>
          <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
            {user.id}
          </code>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="text-muted-foreground">Tạo lúc</span>
          <span>{createdAt}</span>
        </div>
        <p className="text-xs text-muted-foreground">
          AuthGuard chỉ bảo vệ UI phía client. Dữ liệu nhạy cảm cần RLS trên
          Supabase.
        </p>
      </CardContent>
    </Card>
  );
}
