"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { ArrowLeft } from "lucide-react";
import { AdminImageField } from "@/components/admin/admin-image-field";
import { AdminPreviewButton } from "@/components/admin/admin-preview-button";
import { showSavePreview } from "@/components/admin/admin-save-preview";
import { AdminSelect } from "@/components/admin/admin-select";
import { toastSaved } from "@/components/admin/admin-toast";
import { useAdminFormState } from "@/components/admin/use-admin-form-state";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Post } from "@/lib/content/types";
import { getAdminTypeOptions } from "@/lib/data";

const categoryOptions = getAdminTypeOptions("post-category");

type PostFormProps = {
  item?: Post | null;
};

export function PostForm({ item }: PostFormProps) {
  const router = useRouter();
  const isEdit = Boolean(item);
  const initial = useMemo(
    () => ({
      title: item?.title ?? "",
      slug: item?.slug ?? "",
      category: item?.category ?? "tu-van",
      date: item?.date ?? "",
      excerpt: item?.excerpt ?? "",
      body: item?.body.join("\n\n") ?? "",
      imageUrl: item?.imageUrl ?? "/seed/wifi6-modem.jpg",
    }),
    [item]
  );
  const { values, setField, dirty, saved } = useAdminFormState(
    initial,
    item?.slug ?? "new-post"
  );

  function openPreview() {
    const title = values.title.trim() || "Bài viết";
    const body = values.body
      .split(/\n\s*\n/)
      .map((part) => part.trim())
      .filter(Boolean);
    const categoryLabel =
      categoryOptions.find((option) => option.value === values.category)
        ?.label ?? values.category;
    const dateLabel = values.date
      ? new Date(values.date).toLocaleDateString("vi-VN")
      : "Chưa chọn ngày";
    const liveHref = values.slug.trim()
      ? `/tin-tuc/${values.slug.trim()}`
      : "/tin-tuc";

    showSavePreview({
      headline: isEdit ? "Xem trước bài viết" : "Xem trước bài viết mới",
      caption: title,
      imageUrl: values.imageUrl.trim(),
      slot: "card",
      href: liveHref,
      hrefLabel: "Mở trang tin tức",
      article: {
        title,
        excerpt: values.excerpt.trim(),
        categoryLabel,
        dateLabel,
        body,
        imageUrl: values.imageUrl.trim() || undefined,
      },
      confirmLabel: dirty
        ? isEdit
          ? "Lưu thay đổi"
          : "Thêm bài viết"
        : undefined,
      onConfirm: dirty
        ? () => {
            toastSaved(isEdit, "bài viết");
            router.push("/admin/posts");
          }
        : undefined,
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    openPreview();
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          nativeButton={false}
          render={<Link href="/admin/posts" />}
        >
          <ArrowLeft className="size-4" />
          Quay lại
        </Button>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            {isEdit ? "Sửa bài viết" : "Thêm bài viết"}
          </h1>
          <p className="text-sm text-muted-foreground">
            Xem trước bố cục trang tin tức thật, rồi mới lưu.
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Nội dung bài viết</CardTitle>
          <CardDescription>
            Điền thông tin hiển thị trên trang tin tức.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <AdminImageField
              id="post-image"
              label="Ảnh bài viết"
              slot="card"
              value={values.imageUrl}
              onChange={(value) => setField("imageUrl", value)}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="post-title">Tiêu đề</Label>
                <Input
                  id="post-title"
                  name="title"
                  value={values.title}
                  onChange={(event) => setField("title", event.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="post-slug">Đường dẫn</Label>
                <Input
                  id="post-slug"
                  name="slug"
                  value={values.slug}
                  onChange={(event) => setField("slug", event.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="post-category">Danh mục</Label>
                <AdminSelect
                  id="post-category"
                  value={values.category}
                  onValueChange={(value) => setField("category", value)}
                  options={categoryOptions}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="post-date">Ngày</Label>
                <Input
                  id="post-date"
                  name="date"
                  type="date"
                  value={values.date}
                  onChange={(event) => setField("date", event.target.value)}
                  required
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="post-excerpt">Tóm tắt</Label>
                <Textarea
                  id="post-excerpt"
                  name="excerpt"
                  value={values.excerpt}
                  onChange={(event) => setField("excerpt", event.target.value)}
                  rows={3}
                  required
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="post-body">
                  Nội dung (mỗi đoạn cách nhau dòng trống)
                </Label>
                <Textarea
                  id="post-body"
                  name="body"
                  value={values.body}
                  onChange={(event) => setField("body", event.target.value)}
                  rows={12}
                  required
                  className="min-h-64"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <AdminPreviewButton
                dirty={dirty}
                saved={saved}
                allowWhenClean
                onClick={openPreview}
              />
              <Button
                type="button"
                variant="outline"
                nativeButton={false}
                render={<Link href="/admin/posts" />}
              >
                Hủy
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
