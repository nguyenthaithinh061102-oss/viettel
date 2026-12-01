import type { Metadata } from "next";
import { ProductsTable } from "@/components/admin/products-table";

export const metadata: Metadata = {
  title: "Quản lý sản phẩm",
};

export default function AdminProductsPage() {
  return (
    <ProductsTable
      title="Sản phẩm"
      description="Quản lý danh mục demo với dữ liệu tĩnh."
    />
  );
}
