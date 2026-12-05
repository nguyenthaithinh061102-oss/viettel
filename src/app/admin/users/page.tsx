import type { Metadata } from "next";
import { UsersTable } from "@/components/admin/users-table";

export const metadata: Metadata = {
  title: "Quản lý người dùng",
};

export default function AdminUsersPage() {
  return (
    <UsersTable
      title="Người dùng"
      description="Tài khoản truy cập bảng quản trị. Đổi trạng thái trên cột Trạng thái."
    />
  );
}
