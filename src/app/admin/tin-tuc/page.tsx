import type { Metadata } from "next";
import { PostEditor } from "@/components/admin/post-editor";

export const metadata: Metadata = {
  title: "Sửa tin tức",
};

export default function AdminNewsPage() {
  return <PostEditor />;
}
