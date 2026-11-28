import type { Metadata } from "next";
import { ProductsTable } from "@/components/admin/products-table";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Quản lý sản phẩm",
};

export default function AdminProductsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Sản phẩm</h1>
          <p className="text-sm text-muted-foreground">
            Quản lý danh mục demo với dữ liệu tĩnh.
          </p>
        </div>
        <Button className="bg-[#ee0033] text-white hover:bg-[#d4002d]">
          Thêm sản phẩm
        </Button>
      </div>
      <ProductsTable />
    </div>
  );
}
