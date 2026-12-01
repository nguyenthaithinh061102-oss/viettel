import type { Metadata } from "next";
import { PackagesTable } from "@/components/admin/packages-table";

export const metadata: Metadata = {
  title: "Quản lý gói cước",
};

export default function AdminPackagesPage() {
  return (
    <PackagesTable
      title="Gói cước"
      description="Bảng giá Internet, truyền hình và camera trên website. Sửa bằng biểu tượng bút."
    />
  );
}
