import type { Metadata } from "next";
import { PromosTable } from "@/components/admin/promos-table";

export const metadata: Metadata = {
  title: "Quản lý ưu đãi",
};

export default function AdminPromosPage() {
  return (
    <PromosTable
      title="Ưu đãi"
      description="Điều kiện và ưu đãi lắp đặt theo từng dòng sản phẩm."
    />
  );
}
