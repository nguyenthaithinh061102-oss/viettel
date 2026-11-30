import type { Metadata } from "next";
import { SectionEditor } from "@/components/admin/section-editor";

export const metadata: Metadata = {
  title: "Sửa Internet",
};

export default function AdminInternetPage() {
  return (
    <SectionEditor
      category="internet"
      title="Internet"
      publicPath="/internet"
    />
  );
}
