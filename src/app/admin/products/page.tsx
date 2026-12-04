import type { Metadata } from "next";
import { ProductsTable } from "@/components/admin/products-table";

export const metadata: Metadata = {
  title: "Danh mục sản phẩm",
};

export default function AdminProductsPage() {
  return (
    <ProductsTable
      title="Danh mục SP"
      description="Chỉ thêm thiết bị đã có mã và giá. Camera bán lẻ chưa có giá thì không tạo sản phẩm. Combo có giá tháng nằm ở Gói cước."
    />
  );
}
