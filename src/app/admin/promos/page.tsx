import type { Metadata } from "next";
import { PromosTable } from "@/components/admin/promos-table";

export const metadata: Metadata = {
  title: "Quản lý ưu đãi",
};

export default function AdminPromosPage() {
  return (
    <PromosTable
      title="Ưu đãi"
      description="Ưu đãi lắp đặt lưu trong package_edits, theo 3 nhóm Wi-Fi 6, Wi-Fi 7 và doanh nghiệp."
    />
  );
}
