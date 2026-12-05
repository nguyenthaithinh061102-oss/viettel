import type { Metadata } from "next";
import { PackagesTable } from "@/components/admin/packages-table";

export const metadata: Metadata = {
  title: "Quản lý gói cước",
};

export default function AdminPackagesPage() {
  return (
    <PackagesTable
      title="Gói cước"
      description="Internet, truyền hình và camera nằm chung danh sách này. Gói đánh dấu Camera hiện trên trang Camera."
    />
  );
}
