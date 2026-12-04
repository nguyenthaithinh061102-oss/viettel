import type { Metadata } from "next";
import { PromosTable } from "@/components/admin/promos-table";

export const metadata: Metadata = {
  title: "Quản lý ưu đãi",
};

export default function AdminPromosPage() {
  return (
    <PromosTable
      title="Ưu đãi"
      description="Mỗi dòng là một ưu đãi ngắn: đóng trước, phí hòa mạng hoặc quà tặng. Không nhập thông số gói cước vào đây."
    />
  );
}
