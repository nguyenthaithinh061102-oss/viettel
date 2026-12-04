import type { Metadata } from "next";
import { UsersTable } from "@/components/admin/users-table";

export const metadata: Metadata = {
  title: "Quản lý người dùng",
};

export default function AdminUsersPage() {
  return (
    <UsersTable
      title="Người dùng"
      description="Bấm biểu tượng bút để đổi quyền. Tài khoản đang đăng nhập không đổi quyền của chính mình."
    />
  );
}
