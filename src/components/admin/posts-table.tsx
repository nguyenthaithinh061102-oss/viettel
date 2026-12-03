"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AdminBulkDeleteButton } from "@/components/admin/admin-bulk-delete-button";
import { AdminDeleteDialog } from "@/components/admin/admin-delete-dialog";
import { AdminListHeader } from "@/components/admin/admin-list-header";
import { AdminRowActions } from "@/components/admin/admin-row-actions";
import { AdminRowCheckbox } from "@/components/admin/admin-row-checkbox";
import { AdminSelect } from "@/components/admin/admin-select";
import { AdminThumb } from "@/components/admin/admin-thumb";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { posts as rawPosts } from "@/lib/content";
import type { Post, PostCategory } from "@/lib/content/types";
import { demoImageUrl, demoTimestamps } from "@/lib/admin-timestamps";
import { getAdminTypeOptions } from "@/lib/data";

const initialPosts: Post[] = rawPosts.map((item, index) => {
  const demo = demoTimestamps(item.slug, index);
  return {
    ...item,
    imageUrl: item.imageUrl ?? demoImageUrl(item.category || item.slug),
    createdAt: item.createdAt ?? item.date ?? demo.createdAt,
    updatedAt: item.updatedAt ?? demo.updatedAt,
  };
});

const categoryLabel = Object.fromEntries(
  getAdminTypeOptions("post-category").map((item) => [item.value, item.label])
) as Record<PostCategory, string>;

const categoryOptions = getAdminTypeOptions("post-category", {
  allLabel: "Tất cả",
});

type PostsTableProps = {
  title: string;
  description: string;
};

export function PostsTable({ title, description }: PostsTableProps) {
  const [items, setItems] = useState<Post[]>(initialPosts);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirmDelete, setConfirmDelete] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q)
      );
    });
  }, [items, query, category]);

  const allSelected = useMemo(
    () =>
      filtered.length > 0 &&
      filtered.every((item) => selected.has(item.slug)),
    [filtered, selected]
  );

  function resetFilters() {
    setQuery("");
    setCategory("all");
  }

  function toggleOne(slug: string, checked: boolean) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (checked) next.add(slug);
      else next.delete(slug);
      return next;
    });
  }

  function toggleAll(checked: boolean) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (checked) filtered.forEach((item) => next.add(item.slug));
      else filtered.forEach((item) => next.delete(item.slug));
      return next;
    });
  }

  return (
    <div className="space-y-6">
      <AdminListHeader
        title={title}
        description={description}
        action={
          <Button
            className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
            nativeButton={false}
            render={<Link href="/admin/posts/new" />}
          >
            Thêm bài viết
          </Button>
        }
      />

      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:max-w-xl">
          <div className="space-y-2">
            <Label htmlFor="post-search">Tìm kiếm</Label>
            <Input
              id="post-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Tiêu đề, đường dẫn, tóm tắt…"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="post-cat">Danh mục</Label>
            <AdminSelect
              id="post-cat"
              value={category}
              onValueChange={setCategory}
              options={categoryOptions}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">
            Hiển thị {filtered.length}/{items.length} bài viết
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <AdminBulkDeleteButton
              count={selected.size}
              onClick={() => setConfirmDelete(true)}
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={resetFilters}
            >
              Xóa bộ lọc
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl ring-1 ring-foreground/10">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10">
                  <Checkbox
                    checked={allSelected}
                    onCheckedChange={(checked) => toggleAll(Boolean(checked))}
                    aria-label="Chọn tất cả"
                    disabled={filtered.length === 0}
                  />
                </TableHead>
                <TableHead className="w-14">Ảnh</TableHead>
                <TableHead>Tiêu đề</TableHead>
                <TableHead>Danh mục</TableHead>
                <TableHead className="hidden md:table-cell">Ngày tạo</TableHead>
                <TableHead className="hidden md:table-cell">Cập nhật</TableHead>
                <TableHead className="hidden lg:table-cell">Tóm tắt</TableHead>
                <TableHead className="text-right">Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={8}
                    className="text-center text-muted-foreground"
                  >
                    Không có bài viết phù hợp.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((item) => {
                  const editHref = `/admin/posts/${item.slug}/edit`;
                  return (
                    <TableRow key={item.slug}>
                      <TableCell>
                        <AdminRowCheckbox
                          checked={selected.has(item.slug)}
                          onCheckedChange={(checked) =>
                            toggleOne(item.slug, checked)
                          }
                          aria-label={`Chọn ${item.title}`}
                        />
                      </TableCell>
                      <TableCell>
                        <AdminThumb src={item.imageUrl} alt={item.title} />
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{item.title}</div>
                        <div className="text-xs text-muted-foreground">
                          /{item.slug}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">
                          {categoryLabel[item.category]}
                        </Badge>
                      </TableCell>
                    <TableCell className="hidden whitespace-nowrap text-muted-foreground md:table-cell">
                      {item.createdAt}
                    </TableCell>
                    <TableCell className="hidden whitespace-nowrap text-muted-foreground md:table-cell">
                      {item.updatedAt}
                    </TableCell>
                    <TableCell className="hidden max-w-xs truncate text-muted-foreground lg:table-cell">
                      {item.excerpt}
                    </TableCell>
                      <TableCell className="text-right">
                        <AdminRowActions editHref={editHref} />
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <AdminDeleteDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        description={`Bạn có chắc muốn xóa ${selected.size} bài viết đã chọn? Không thể hoàn tác trên danh sách hiện tại.`}
        onConfirm={() => {
          setItems((prev) => prev.filter((item) => !selected.has(item.slug)));
          setSelected(new Set());
        }}
      />
    </div>
  );
}
