import type { Metadata } from "next";
import { PromosTable } from "@/components/admin/promos-table";

export const metadata: Metadata = {
  title: "Quản lý ưu đãi",
};

export default function AdminPromosPage() {
  return (
    <PromosTable
      title="Ưu đãi"
      description="Mỗi ưu đãi là một bài: tiêu đề, ảnh bìa, tóm tắt và nội dung. Không có phần SEO."
    />
  );
}
