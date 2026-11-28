import type { Metadata } from "next";
import { UsersTable } from "@/components/admin/users-table";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Quản lý người dùng",
};

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Người dùng</h1>
          <p className="text-sm text-muted-foreground">
            Danh sách demo — không lưu thay đổi.
          </p>
        </div>
        <Button className="bg-[#ee0033] text-white hover:bg-[#d4002d]">
          Thêm người dùng
        </Button>
      </div>
      <UsersTable />
    </div>
  );
}
