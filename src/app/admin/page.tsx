import type { Metadata } from "next";
import { StatCards } from "@/components/admin/stat-cards";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Admin Dashboard",
};

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Tổng quan demo — dữ liệu tĩnh, chưa có backend.
        </p>
      </div>

      <StatCards />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Hoạt động gần đây</CardTitle>
            <CardDescription>
              Người dùng mới đăng ký gói Fiber 100Mbps.
            </CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Ghi chú hệ thống</CardTitle>
            <CardDescription>
              Static export phù hợp UI. Auth/CRUD thật cần API hoặc dịch vụ
              ngoài.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
