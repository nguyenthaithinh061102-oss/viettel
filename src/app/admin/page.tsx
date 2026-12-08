import type { Metadata } from "next";
import { DashboardQuickActions } from "@/components/admin/dashboard-quick-actions";
import { DashboardRecentLeads } from "@/components/admin/dashboard-recent-leads";
import { StatCards } from "@/components/admin/stat-cards";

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

      <DashboardRecentLeads />
    </div>
  );
}
