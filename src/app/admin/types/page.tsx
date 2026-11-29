import type { Metadata } from "next";
import { TypesTable } from "@/components/admin/types-table";

export const metadata: Metadata = {
  title: "Quản lý danh mục",
};

export default function AdminTypesPage() {
  return (
    <TypesTable
      title="Danh mục / Loại"
      description="Quản lý loại dùng cho form và bộ lọc admin (UI demo)."
    />
  );
}
