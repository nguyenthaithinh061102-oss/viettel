import type { Metadata } from "next";
import { TypesTable } from "@/components/admin/types-table";

export const metadata: Metadata = {
  title: "Quản lý danh mục",
};

export default function AdminTypesPage() {
  return (
    <TypesTable
      title="Danh mục / Loại"
      description="Nhãn đang dùng, trích từ sản phẩm, gói cước, bài viết, ưu đãi, khách đăng ký và người dùng."
    />
  );
}