import type { Metadata } from "next";
import { ProductsTable } from "@/components/admin/products-table";

export const metadata: Metadata = {
  title: "Danh mục sản phẩm",
};

export default function AdminProductsPage() {
  return (
    <ProductsTable
      title="Danh mục SP"
      description="Sản phẩm / thiết bị nội bộ - khác với bảng Gói cước hiển thị trên website."
    />
  );
}
