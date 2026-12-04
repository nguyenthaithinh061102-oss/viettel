import type { Metadata } from "next";
import { PostsTable } from "@/components/admin/posts-table";

export const metadata: Metadata = {
  title: "Quản lý bài viết",
};

export default function AdminPostsPage() {
  return (
    <PostsTable
      title="Bài viết"
      description="Bài viết hiện trên trang tin tức."
    />
  );
}
