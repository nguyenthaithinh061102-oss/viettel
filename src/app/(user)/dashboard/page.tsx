import type { Metadata } from "next";
import { AuthGuard } from "@/components/auth/auth-guard";
import { LogoutButton } from "@/components/auth/logout-button";
import { UserProfile } from "@/components/auth/user-profile";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  return (
    <AuthGuard>
      <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Khu vực người dùng đã đăng nhập (bảo vệ UI phía client).
            </p>
          </div>
          <LogoutButton />
        </div>

        <UserProfile />

        <Card>
          <CardHeader>
            <CardTitle>Lưu ý bảo mật</CardTitle>
            <CardDescription>
              AuthGuard không thay thế bảo mật server. Khi kết nối bảng dữ liệu
              trên Supabase, hãy bật Row Level Security (RLS) và viết policy phù
              hợp trước khi expose dữ liệu.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </AuthGuard>
  );
}
