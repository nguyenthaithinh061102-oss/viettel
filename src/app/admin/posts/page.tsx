import type { Metadata } from "next";
import { PostsTable } from "@/components/admin/posts-table";

export const metadata: Metadata = {
  title: "Quản lý bài viết",
};

export default function AdminPostsPage() {
  return (
    <PostsTable
      title="Bài viết"
      description="Tin tức và hướng dẫn trên website. Mở form sửa bằng biểu tượng bút."
    />
  );
}
