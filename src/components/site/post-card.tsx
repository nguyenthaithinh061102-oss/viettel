import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Post } from "@/lib/content";

const categoryLabel = {
  "tu-van": "Tư vấn",
  "huong-dan": "Hướng dẫn",
  "uu-dai": "Ưu đãi",
} as const;

type PostCardProps = {
  post: Post;
};

export function PostCard({ post }: PostCardProps) {
  return (
    <Link
      href={
        post.slug.startsWith("bai-")
          ? `/tin-tuc/xem?slug=${post.slug}`
          : `/tin-tuc/${post.slug}`
      }
      className="block h-full"
    >
      <Card className="h-full transition-transform duration-300 hover:-translate-y-1">
        <CardHeader>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{categoryLabel[post.category]}</Badge>
            <span className="text-xs text-muted-foreground">
              {new Date(post.date).toLocaleDateString("vi-VN")}
            </span>
          </div>
          <CardTitle className="text-base leading-snug">{post.title}</CardTitle>
          <CardDescription>{post.excerpt}</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
}
