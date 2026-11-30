import type { Metadata } from "next";
import { SectionEditor } from "@/components/admin/section-editor";

export const metadata: Metadata = {
  title: "Sửa camera",
};

export default function AdminCameraPage() {
  return (
    <SectionEditor category="camera" title="Camera" publicPath="/camera" />
  );
}
