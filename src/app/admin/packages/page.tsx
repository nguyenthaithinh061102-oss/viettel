import type { Metadata } from "next";
import { PackagesTable } from "@/components/admin/packages-table";

export const metadata: Metadata = {
  title: "Quản lý gói cước",
};

export default function AdminPackagesPage() {
  return (
    <PackagesTable
      title="Gói cước"
      description="Internet, truyền hình và combo có giá tháng. Form chỉ gồm mã, tên, giá, tốc độ và thiết bị. Ưu đãi nhập ở mục Ưu đãi."
    />
  );
}
