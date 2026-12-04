"use client";

import { useSearchParams } from "next/navigation";
import { PostForm } from "@/components/admin/post-form";

export function PostFormFromQuery() {
  const id = useSearchParams().get("id") ?? undefined;
  return <PostForm slug={id} />;
}
