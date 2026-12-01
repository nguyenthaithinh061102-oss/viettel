import type { Metadata } from "next";
import { PostsTable } from "@/components/admin/posts-table";

export const metadata: Metadata = {
  title: "Quản lý bài viết",
};

export default function AdminPostsPage() {
  return (
    <PostsTable
      title="Bài viết"
      description="Cập nhật tin tức / bài viết (UI demo — không lưu thay đổi)."
    />
  );
}
