import type { Metadata } from "next";
import { PackagesTable } from "@/components/admin/packages-table";

export const metadata: Metadata = {
  title: "Quản lý gói cước",
};

export default function AdminPackagesPage() {
  return (
    <PackagesTable
      title="Gói cước"
      description="Dữ liệu gói lưu trong database. Sửa bằng biểu tượng bút; giá và tên hiện trên website."
    />
  );
}
