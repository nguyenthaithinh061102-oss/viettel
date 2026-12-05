"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useAdminAccess } from "@/components/admin/admin-access";
import { AdminBulkDeleteButton } from "@/components/admin/admin-bulk-delete-button";
import { AdminDeleteDialog } from "@/components/admin/admin-delete-dialog";
import { AdminListHeader } from "@/components/admin/admin-list-header";
import { AdminRowActions } from "@/components/admin/admin-row-actions";
import { AdminRowCheckbox, AdminSelectHead } from "@/components/admin/admin-row-checkbox";
import { AdminSelect } from "@/components/admin/admin-select";
import { AdminSortHead } from "@/components/admin/admin-sort-head";
import { AdminThumb } from "@/components/admin/admin-thumb";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { toast } from "@/components/admin/admin-toast";
import { asPostCategory, type PostCategory } from "@/lib/content/types";
import { Eye, Trash2 } from "lucide-react";
import { getAdminTypeOptions } from "@/lib/data";
import { sortRows, useAdminSort } from "@/lib/admin-sort";
import { articleHref, publicPostSlug } from "@/lib/post-href";
import {
  deleteSitePost,
  fetchAllPosts,
  saveSitePost,
  sitePostErrorMessage,
  type SitePost,
} from "@/lib/site-posts";

type ListPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: PostCategory;
  imageUrl?: string;
  content: string;
  status: "draft" | "published";
  updatedAt: string;
};

function toAdminPost(row: SitePost): ListPost {
  const category = asPostCategory(row.category);
  const updated = row.updated_at || row.created_at;
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    category,
    imageUrl: row.image_url || undefined,
    content: row.content,
    status: row.status === "draft" ? "draft" : "published",
    updatedAt: updated ? new Date(updated).toLocaleString("vi-VN") : "—",
  };
}

const categoryLabel = Object.fromEntries(
  getAdminTypeOptions("post-category").map((item) => [item.value, item.label])
) as Record<PostCategory, string>;

const categoryOptions = getAdminTypeOptions("post-category", {
  allLabel: "Tất cả",
});
const statusOptions = [
  { value: "all", label: "Tất cả" },
  { value: "published", label: "Đã xuất bản" },
  { value: "draft", label: "Bản nháp" },
];

type PostsTableProps = {
  title: string;
  description: string;
};

export function PostsTable({ title, description }: PostsTableProps) {
  const { canEdit } = useAdminAccess();
  const [items, setItems] = useState<ListPost[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function load() {
      const first = await fetchAllPosts();
      if (!mounted) return;
      if (first.error) {
        setLoadError(sitePostErrorMessage(first.error));
        return;
      }

      setLoadError(null);
      setItems(((first.data ?? []) as SitePost[]).map(toAdminPost));
    }

    void load();
    return () => {
      mounted = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (status !== "all" && item.status !== status) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q)
      );
    });
  }, [items, query, category, status]);

  const sort = useAdminSort("title");
  const sorted = useMemo(
    () =>
      sortRows(filtered, sort.direction, (item) => {
        switch (sort.key) {
          case "category":
            return categoryLabel[item.category] ?? item.category;
          case "status":
            return item.status === "published" ? "Đã xuất bản" : "Bản nháp";
          case "updatedAt":
            return item.updatedAt;
          default:
            return item.title;
        }
      }),
    [filtered, sort.direction, sort.key]
  );

  const allSelected = useMemo(
    () =>
      filtered.length > 0 &&
      filtered.every((item) => selected.has(item.id)),
    [filtered, selected]
  );

  function resetFilters() {
    setQuery("");
    setCategory("all");
    setStatus("all");
  }

  async function setStatusFor(item: ListPost, next: "draft" | "published") {
    const { error } = await saveSitePost({
      id: item.id,
      slug: item.slug,
      title: item.title,
      excerpt: item.excerpt,
      content: item.content,
      category: item.category,
      imageUrl: item.imageUrl,
      status: next,
    });
    if (error) {
      toast({
        title: "Chưa đổi được trạng thái",
        description: sitePostErrorMessage(error),
        tone: "destructive",
      });
      return;
    }
    setItems((prev) =>
      prev.map((row) => (row.id === item.id ? { ...row, status: next } : row))
    );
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
      if (checked) filtered.forEach((item) => next.add(item.id));
      else filtered.forEach((item) => next.delete(item.id));
      return next;
    });
  }

  return (
    <div className="space-y-6">
      <AdminListHeader
        title={title}
        description={description}
        action={
          canEdit ? (
            <Button
              className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
              nativeButton={false}
              render={<Link href="/admin/posts/new" />}
            >
              Thêm bài viết
            </Button>
          ) : undefined
        }
      />

      {loadError ? (
        <p className="rounded-xl bg-white p-4 text-sm text-[#ee0033] ring-1 ring-[#ee0033]/20">
          {loadError}
        </p>
      ) : null}

      <div className="space-y-4">
        <div className="flex flex-wrap items-end gap-3">
          <div className="w-full space-y-2 sm:w-40">
            <Label htmlFor="post-status">Trạng thái</Label>
            <AdminSelect
              id="post-status"
              value={status}
              onValueChange={setStatus}
              options={statusOptions}
            />
          </div>
          <div className="w-full space-y-2 sm:w-44">
            <Label htmlFor="post-cat">Danh mục</Label>
            <AdminSelect
              id="post-cat"
              value={category}
              onValueChange={setCategory}
              options={categoryOptions}
            />
          </div>
          <div className="w-full min-w-56 flex-1 space-y-2 sm:max-w-md">
            <Label htmlFor="post-search">Tìm kiếm</Label>
            <Input
              id="post-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Tiêu đề hoặc đường dẫn…"
            />
          </div>
          <Button type="button" variant="outline" onClick={() => window.location.reload()}>
            Tải lại
          </Button>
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

        <div className="min-w-0 overflow-hidden rounded-xl ring-1 ring-foreground/10">
          <Table>
            <TableHeader>
              <TableRow>
                <AdminSelectHead
                  checked={allSelected}
                  disabled={filtered.length === 0}
                  onCheckedChange={toggleAll}
                />
                <TableHead className="w-14">Ảnh</TableHead>
                <AdminSortHead label="Tiêu đề" column="title" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Danh mục" column="category" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Trạng thái" column="status" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Cập nhật" column="updatedAt" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} className="hidden md:table-cell" />
                <TableHead className="whitespace-nowrap text-right">Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="text-center text-muted-foreground"
                  >
                    Không có bài viết phù hợp.
                  </TableCell>
                </TableRow>
              ) : (
                sorted.map((item) => {
                  const editHref = `/admin/posts/edit?id=${item.id}`;
                  return (
                    <TableRow key={item.id}>
                      <AdminRowCheckbox
                        checked={selected.has(item.id)}
                        onCheckedChange={(checked) =>
                          toggleOne(item.id, checked)
                        }
                        aria-label={`Chọn ${item.title}`}
                      />
                      <TableCell>
                        <AdminThumb src={item.imageUrl} alt={item.title} />
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{item.title}</div>
                        <div className="text-xs text-muted-foreground">
                          /{publicPostSlug(item.slug)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">
                          {categoryLabel[item.category]}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {item.status === "published" ? "Đã xuất bản" : "Bản nháp"}
                        </Badge>
                      </TableCell>
                      <TableCell className="hidden whitespace-nowrap text-muted-foreground md:table-cell">
                        {item.updatedAt}
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-right">
                        <div className="inline-flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            nativeButton={false}
                            render={
                              <Link
                                href={articleHref(item.slug)}
                                target="_blank"
                              />
                            }
                            aria-label="Xem bài"
                          >
                            <Eye className="size-4" />
                          </Button>
                          <AdminRowActions editHref={editHref} />
                          {canEdit ? (
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                void setStatusFor(
                                  item,
                                  item.status === "published" ? "draft" : "published"
                                )
                              }
                            >
                              {item.status === "published" ? "Gỡ xuất bản" : "Xuất bản"}
                            </Button>
                          ) : null}
                          {canEdit ? (
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-sm"
                              aria-label="Xóa bài"
                              onClick={() => {
                                setSelected(new Set([item.id]));
                                setConfirmDelete(true);
                              }}
                            >
                              <Trash2 className="size-4 text-[#ee0033]" />
                            </Button>
                          ) : null}
                        </div>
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
        description={`Bạn có chắc muốn xóa ${selected.size} bài viết đã chọn? Bài sẽ mất và không lấy lại được.`}
        successTitle="Đã xóa bài viết"
        successDescription="Bài đã được gỡ khỏi danh sách."
        onConfirm={async () => {
          const ids = Array.from(selected);
          const results = await Promise.all(ids.map((id) => deleteSitePost(id)));
          const failed = results.find((result) => result.error);
          if (failed?.error) {
            toast({
              title: "Chưa xóa được bài viết",
              description: sitePostErrorMessage(failed.error),
              tone: "destructive",
            });
            return false;
          }
          setItems((prev) => prev.filter((item) => !ids.includes(item.id)));
          setSelected(new Set());
          return true;
        }}
      />
    </div>
  );
}
