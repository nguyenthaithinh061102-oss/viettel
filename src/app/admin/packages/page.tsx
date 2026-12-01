import type { Metadata } from "next";
import { PackagesTable } from "@/components/admin/packages-table";

export const metadata: Metadata = {
  title: "Quản lý gói cước",
};

export default function AdminPackagesPage() {
  return (
    <PackagesTable
      title="Gói cước"
      description="Cập nhật gói cước và giá (UI demo — không lưu thay đổi)."
    />
  );
}
