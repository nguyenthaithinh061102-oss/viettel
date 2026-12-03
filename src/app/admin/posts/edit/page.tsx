import type { Metadata } from "next";
import { Suspense } from "react";
import { PostFormFromQuery } from "@/components/admin/post-form-from-query";

export const metadata: Metadata = {
  title: "Sửa bài viết",
};

export default function AdminEditPostPage() {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Đang mở bài viết…</p>}>
      <PostFormFromQuery />
    </Suspense>
  );
}
