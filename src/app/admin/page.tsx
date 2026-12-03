import type { Metadata } from "next";
import { DashboardQuickActions } from "@/components/admin/dashboard-quick-actions";
import { DashboardRecentLeads } from "@/components/admin/dashboard-recent-leads";
import { StatCards } from "@/components/admin/stat-cards";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Tổng quan quản trị",
};

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Tổng quan</h1>
        <p className="text-sm text-muted-foreground">
          Theo dõi gói cước, bài viết, ưu đãi và khách đăng ký tư vấn.
        </p>
      </div>

      <StatCards />

      <DashboardQuickActions />

      <div className="grid gap-4 lg:grid-cols-2">
        <DashboardRecentLeads />
        <Card className="border-transparent bg-white/80 ring-[#ee0033]/10">
          <CardHeader>
            <CardTitle>Hướng dẫn nhanh</CardTitle>
            <CardDescription>
              Dùng <span className="font-medium text-foreground">Gói cước</span>{" "}
              cho bảng giá trên website.{" "}
              <span className="font-medium text-foreground">Danh mục SP</span>{" "}
              dành cho sản phẩm / thiết bị nội bộ. Sửa dòng bằng biểu tượng bút;
              đổi trạng thái trực tiếp trên cột trạng thái.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
