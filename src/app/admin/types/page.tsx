import type { Metadata } from "next";
import { TypesTable } from "@/components/admin/types-table";

export const metadata: Metadata = {
  title: "Quản lý danh mục",
};

export default function AdminTypesPage() {
  return (
    <TypesTable
      title="Danh mục / Loại"
      description="Nhãn dùng cho bộ lọc và form (trạng thái, vai trò, nhóm ưu đãi…)."
    />
  );
}