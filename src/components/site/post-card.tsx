import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { postCategoryLabel, type Post } from "@/lib/content/types";
import { articleHref } from "@/lib/post-href";

type PostCardProps = {
  post: Post;
  /** First cards can stay eager; rest should lazy-load. */
  priority?: boolean;
};

export function PostCard({ post, priority = false }: PostCardProps) {
  return (
    <Link href={articleHref(post.slug)} className="block h-full">
      <Card className="post-card h-full overflow-hidden transition-transform duration-300 hover:-translate-y-1">
        {post.imageUrl ? (
          <div className="post-card-media relative aspect-[16/10] overflow-hidden bg-[#fff7f8]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.imageUrl}
              alt={post.title}
              width={640}
              height={400}
              loading={priority ? "eager" : "lazy"}
              decoding="async"
              sizes="(max-width: 768px) 92vw, 420px"
              className="absolute inset-0 size-full object-cover object-center"
            />
          </div>
        ) : null}
        <CardHeader className="max-md:min-w-0 max-md:flex-1 max-md:px-3 max-md:py-3">
          <div className="mb-2 flex flex-wrap items-center gap-2 max-md:mb-1">
            <Badge
              variant="secondary"
              className="h-auto min-h-5 max-w-full shrink whitespace-normal"
            >
              {postCategoryLabel[post.category]}
            </Badge>
            <span aria-hidden className="text-xs text-muted-foreground">
              ·
            </span>
            <time
              dateTime={post.date}
              className="text-xs text-muted-foreground"
            >
              {new Date(post.date).toLocaleDateString("vi-VN")}
            </time>
          </div>
          <CardTitle className="text-base leading-snug">{post.title}</CardTitle>
          <CardDescription className="max-md:line-clamp-3">
            {post.excerpt}
          </CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
}
