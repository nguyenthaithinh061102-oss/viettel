import type { Metadata } from "next";
import { SectionEditor } from "@/components/admin/section-editor";

export const metadata: Metadata = {
  title: "Sửa truyền hình",
};

export default function AdminTvPage() {
  return (
    <SectionEditor
      category="truyen-hinh"
      title="Truyền hình"
      publicPath="/truyen-hinh"
    />
  );
}
