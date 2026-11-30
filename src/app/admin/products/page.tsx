import type { Metadata } from "next";
import { ProductsManager } from "@/components/admin/products-manager";

export const metadata: Metadata = {
  title: "Quản lý sản phẩm",
};

export default function AdminProductsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Sản phẩm</h1>
        <p className="text-sm text-muted-foreground">
          Thêm sản phẩm, sửa giá và sửa bài viết. Chọn trạng thái Đang bán để
          hiện trên trang Sản phẩm.
        </p>
      </div>
      <ProductsManager />
    </div>
  );
}
