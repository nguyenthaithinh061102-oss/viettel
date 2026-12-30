"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Eye, PenLine, RefreshCw, Search } from "lucide-react";
import { useAdminAccess } from "@/components/admin/admin-access";
import { AdminImageField } from "@/components/admin/admin-image-field";
import { PostRichEditor } from "@/components/admin/post-rich-editor";
import { AdminSelect } from "@/components/admin/admin-select";
import { toast } from "@/components/admin/admin-toast";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { getPostBySlug } from "@/lib/content";
import { asPostCategory, defaultPostCategory, type PostCategory } from "@/lib/content/types";
import { getAdminTypeOptions } from "@/lib/data";
import { articleHref } from "@/lib/post-href";
import { getSiteUrl } from "@/lib/seo/config";
import {
  markdownToHtml,
  postTableClass,
  sanitizePostHtml,
  slugifyTitle,
  textToHtml,
} from "@/lib/post-body";
import {
  fetchAllPosts,
  saveSitePost,
  sitePostErrorMessage,
  type PostExtras,
  type SitePost,
} from "@/lib/site-posts";

const categoryOptions = getAdminTypeOptions("post-category");

type Draft = {
  title: string;
  slug: string;
  slugTouched: boolean;
  category: PostCategory;
  excerpt: string;
  tags: string;
  imageUrl: string;
  content: string;
  editor: "markdown" | "rich";
  view: "edit" | "preview" | "split";
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  canonicalUrl: string;
  noindex: boolean;
  slugEn: string;
};

const emptyDraft: Draft = {
  title: "",
  slug: "",
  slugTouched: false,
  category: defaultPostCategory,
  excerpt: "",
  tags: "",
  imageUrl: "",
  content: "",
  editor: "rich",
  view: "edit",
  metaTitle: "",
  metaDescription: "",
  metaKeywords: "",
  canonicalUrl: "",
  noindex: false,
  slugEn: "",
};

function categoryOf(value: string | null | undefined): PostCategory {
  return asPostCategory(value);
}

function draftFromRow(row: SitePost): Draft {
  const extras = row.extras ?? {};
  const editor = extras.editor === "markdown" ? "markdown" : "rich";
  return {
    ...emptyDraft,
    title: row.title,
    slug: row.slug,
    slugTouched: true,
    category: categoryOf(row.category),
    excerpt: row.excerpt,
    tags: (extras.tags ?? []).join(", "),
    imageUrl: row.image_url ?? "",
    content: editor === "markdown" ? row.content : textToHtml(row.content),
    editor,
    metaTitle: extras.metaTitle ?? "",
    metaDescription: extras.metaDescription ?? "",
    metaKeywords: extras.metaKeywords ?? "",
    canonicalUrl: extras.canonicalUrl ?? "",
    noindex: Boolean(extras.noindex),
    slugEn: extras.slugEn ?? "",
  };
}

function draftFromContent(slug: string): Draft | null {
  const post = getPostBySlug(slug);
  if (!post) return null;
  return {
    ...emptyDraft,
    title: post.title,
    slug: post.slug,
    slugTouched: true,
    category: post.category,
    excerpt: post.excerpt,
    imageUrl: post.imageUrl ?? "",
    content: textToHtml(post.body.join("\n\n")),
  };
}

function snapshot(draft: Draft) {
  return JSON.stringify(draft);
}

type PostFormProps = {
  slug?: string;
};

export function PostForm({ slug }: PostFormProps) {
  const { canEdit } = useAdminAccess();
  const router = useRouter();
  const isEdit = Boolean(slug);
  const [postId, setPostId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [baseline, setBaseline] = useState(snapshot(emptyDraft));
  const [loading, setLoading] = useState(isEdit);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [missing, setMissing] = useState(false);
  const [saving, setSaving] = useState<"draft" | "published" | null>(null);
  const [tab, setTab] = useState("compose");
  const [device, setDevice] = useState<"mobile" | "tablet" | "laptop" | "full">("laptop");

  useEffect(() => {
    if (!slug) return;
    let mounted = true;
    fetchAllPosts().then(({ data, error }) => {
      if (!mounted) return;
      if (error) {
        setLoadError(sitePostErrorMessage(error));
        setLoading(false);
        return;
      }
      const row = ((data ?? []) as SitePost[]).find(
        (post) => post.id === slug || post.slug === slug
      );
      if (row) setPostId(row.id);
      const next = row ? draftFromRow(row) : draftFromContent(slug);
      if (!next) {
        setMissing(true);
        setLoading(false);
        return;
      }
      setDraft(next);
      setBaseline(snapshot(next));
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, [slug]);

  const dirty = snapshot(draft) !== baseline;
  const previewHtml = useMemo(
    () =>
      sanitizePostHtml(
        draft.editor === "markdown" ? markdownToHtml(draft.content) : draft.content
      ),
    [draft.content, draft.editor]
  );
  const publicSlug = draft.slug.trim() || "duong-dan";
  const seoTitle = (draft.metaTitle || draft.title || "Chưa có tiêu đề").slice(0, 70);
  const seoDescription = (draft.metaDescription || draft.excerpt || "Chưa có mô tả.").slice(0, 160);
  const seoUrl =
    draft.canonicalUrl.trim() ||
    `${getSiteUrl().replace(/\/$/, "")}${articleHref(publicSlug)}`;

  function patch(partial: Partial<Draft>) {
    setDraft((current) => ({ ...current, ...partial }));
  }

  function changeTitle(title: string) {
    setDraft((current) => ({
      ...current,
      title,
      slug: current.slugTouched ? current.slug : slugifyTitle(title),
    }));
  }

  async function persist(status: "draft" | "published") {
    const title = draft.title.trim();
    const nextSlug = slugifyTitle(draft.slug.trim() || title);
    if (!title || !nextSlug) {
      toast({
        title: "Thiếu tiêu đề hoặc đường dẫn",
        description: "Điền tiêu đề trước khi lưu. Đường dẫn được tạo từ tiêu đề.",
        tone: "destructive",
      });
      setTab("compose");
      return;
    }
    if (draft.excerpt.trim().length > 160 || draft.metaTitle.trim().length > 70 || draft.metaDescription.trim().length > 160) {
      toast({
        title: "Một ô đang dài hơn giới hạn",
        description: "Tóm tắt và meta description tối đa 160 ký tự. Meta title tối đa 70 ký tự.",
        tone: "destructive",
      });
      return;
    }
    const extras: PostExtras = {
      tags: draft.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      metaTitle: draft.metaTitle.trim(),
      metaDescription: draft.metaDescription.trim(),
      metaKeywords: draft.metaKeywords.trim(),
      canonicalUrl: draft.canonicalUrl.trim(),
      noindex: draft.noindex,
      slugEn: draft.slugEn.trim(),
      editor: draft.editor,
    };
    setSaving(status);
    const { error } = await saveSitePost({
      id: postId ?? undefined,
      slug: nextSlug,
      title,
      excerpt: draft.excerpt.trim(),
      content: draft.content,
      category: draft.category,
      imageUrl: draft.imageUrl.trim(),
      status,
      extras,
    });
    setSaving(null);
    if (error) {
      toast({
        title: "Chưa lưu được bài viết",
        description: sitePostErrorMessage(error),
        tone: "destructive",
      });
      return;
    }
    toast({
      title: status === "published" ? "Đã xuất bản bài viết" : "Đã lưu nháp",
      description:
        status === "published"
          ? "Bài đã hiện trên trang tin tức."
          : "Bản nháp chỉ hiện trong trang quản trị.",
    });
    router.push("/admin/posts");
  }

  if (loading) {
    return <p className="text-sm text-muted-foreground">Đang mở bài viết…</p>;
  }

  if (loadError || missing) {
    return (
      <div className="space-y-4">
        <Button variant="outline" size="sm" nativeButton={false} render={<Link href="/admin/posts" />}>
          Quay lại
        </Button>
        <p className="rounded-xl bg-white p-4 text-sm text-[#ee0033] ring-1 ring-[#ee0033]/20">
          {loadError ?? "Không tìm thấy bài viết này."}
        </p>
      </div>
    );
  }

  const deviceWidth = {
    mobile: "max-w-[390px]",
    tablet: "max-w-[768px]",
    laptop: "max-w-[1024px]",
    full: "max-w-none",
  }[device];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm text-muted-foreground">
            <Link href="/admin/posts" className="hover:underline">
              Bài viết
            </Link>
            <span> / {isEdit ? "Sửa bài" : "Bài mới"}</span>
            {dirty ? <span className="ml-2 text-amber-700">Có thay đổi chưa lưu</span> : null}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Xuất bản sẽ hiện bài trên trang tin tức. Bản nháp chỉ thấy trong trang quản trị.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            nativeButton={false}
            render={<Link href="/admin/posts" />}
          >
            <ArrowLeft className="size-4" />
            Quay lại
          </Button>
          {canEdit ? (
            <Button
              type="button"
              variant="outline"
              disabled={saving !== null}
              onClick={() => void persist("draft")}
            >
              {saving === "draft" ? "Đang lưu…" : "Lưu nháp"}
            </Button>
          ) : null}
          {canEdit ? (
            <Button
              type="button"
              className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
              disabled={saving !== null}
              onClick={() => void persist("published")}
            >
              {saving === "published" ? "Đang xuất bản…" : "Xuất bản"}
            </Button>
          ) : null}
        </div>
      </div>

      <div className="rounded-xl bg-white p-4 ring-1 ring-foreground/10 sm:p-6">
        <Tabs value={tab} onValueChange={(value) => setTab(String(value))}>
          <TabsList variant="line" className="mb-6 w-full justify-center">
            <TabsTrigger value="compose">
              <PenLine />
              Soạn thảo
            </TabsTrigger>
            <TabsTrigger value="seo">
              <Search />
              SEO
            </TabsTrigger>
            <TabsTrigger value="preview">
              <Eye />
              Xem trước
            </TabsTrigger>
          </TabsList>

          <TabsContent value="compose" keepMounted className="space-y-5">
            <fieldset disabled={!canEdit} className="min-w-0 space-y-5 border-0 p-0">
            <Field
              label="Tiêu đề (Heading 1)"
              hint="Tiêu đề hiện trên trang bài viết và là nguồn tạo đường dẫn."
              required
            >
              <Input value={draft.title} onChange={(event) => changeTitle(event.target.value)} placeholder="Tiêu đề bài viết" />
            </Field>
            <Field label="Đường dẫn" hint="Tự tạo từ tiêu đề cho đến khi bạn sửa tay.">
              <div className="flex gap-2">
                <Input
                  value={draft.slug}
                  onChange={(event) => patch({ slug: event.target.value, slugTouched: true })}
                  placeholder="duong-dan-bai-viet"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Tạo lại đường dẫn từ tiêu đề"
                  onClick={() => patch({ slug: slugifyTitle(draft.title), slugTouched: false })}
                >
                  <RefreshCw />
                </Button>
              </div>
            </Field>
            <Field label="Danh mục" required>
              <AdminSelect
                value={draft.category}
                onValueChange={(value) => patch({ category: categoryOf(value) })}
                options={categoryOptions}
              />
            </Field>
            <Field label="Tóm tắt" hint="Mô tả ngắn cho thẻ bài và SEO (tối đa 160 ký tự)." count={draft.excerpt.length} max={160}>
              <Textarea
                value={draft.excerpt}
                onChange={(event) => patch({ excerpt: event.target.value })}
                rows={3}
                placeholder="Tóm tắt ngắn…"
              />
            </Field>
            <Field label="Thẻ" hint="Cách nhau bằng dấu phẩy. Ví dụ: wifi, lap-dat">
              <Input
                value={draft.tags}
                onChange={(event) => patch({ tags: event.target.value })}
                placeholder="wifi, lap-dat"
              />
            </Field>
            <AdminImageField
              id="post-cover"
              label="Ảnh bìa"
              hint="Ảnh bìa tỷ lệ 1200 × 675. Hiện trên thẻ bài và đầu bài viết."
              slot="card"
              variant="cover"
              value={draft.imageUrl}
              onChange={(value) => patch({ imageUrl: value })}
            />
            <Field label="Nội dung" hint="Soạn nội dung rồi xem trước ngay bên cạnh." required>
              <PostRichEditor
                value={draft.content}
                onChange={(content) => patch({ content })}
                mode={draft.editor}
                onModeChange={(editor) => patch({ editor })}
                view={draft.view}
                onViewChange={(view) => patch({ view })}
                readOnly={!canEdit}
              />
            </Field>
            </fieldset>
          </TabsContent>

          <TabsContent value="seo" keepMounted className="space-y-5">
            <fieldset disabled={!canEdit} className="min-w-0 space-y-5 border-0 p-0">
            <Field label="Meta title" hint="Tiêu đề trên Google. Bỏ trống sẽ dùng tiêu đề bài. Tối đa 70 ký tự." count={draft.metaTitle.length} max={70}>
              <Input value={draft.metaTitle} onChange={(event) => patch({ metaTitle: event.target.value })} placeholder="Tối đa 70 ký tự" />
            </Field>
            <Field label="Meta description" hint="Đoạn mô tả trên kết quả tìm kiếm. Tối đa 160 ký tự." count={draft.metaDescription.length} max={160}>
              <Textarea
                value={draft.metaDescription}
                onChange={(event) => patch({ metaDescription: event.target.value })}
                rows={3}
                placeholder="Mô tả ngắn nội dung bài viết…"
              />
            </Field>
            <Field label="Meta keywords" hint="Các từ khóa, phân tách bằng dấu phẩy.">
              <Input
                value={draft.metaKeywords}
                onChange={(event) => patch({ metaKeywords: event.target.value })}
                placeholder="internet, wifi, camera"
              />
            </Field>
            <Field label="Canonical URL" hint="URL chuẩn của bài. Bỏ trống nếu dùng URL mặc định.">
              <Input
                value={draft.canonicalUrl}
                onChange={(event) => patch({ canonicalUrl: event.target.value })}
                placeholder={`${getSiteUrl().replace(/\/$/, "")}/tin-tuc/...`}
              />
            </Field>
            <label className="flex items-start gap-2 text-sm">
              <Checkbox
                checked={draft.noindex}
                onCheckedChange={(checked) => patch({ noindex: Boolean(checked) })}
              />
              <span>
                <span className="font-medium">Noindex</span>
                <span className="mt-1 block text-muted-foreground">
                  Không đề nghị công cụ tìm kiếm lập chỉ mục bài này.
                </span>
              </span>
            </label>
            <Field label="URL theo ngôn ngữ" hint="Bỏ trống sẽ dùng đường dẫn mặc định. Site hiện xuất bản bằng tiếng Việt.">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Tiếng Việt</p>
                  <Input value={draft.slug} onChange={(event) => patch({ slug: event.target.value, slugTouched: true })} placeholder="dùng slug mặc định" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">English</p>
                  <Input value={draft.slugEn} onChange={(event) => patch({ slugEn: event.target.value })} placeholder="dùng slug mặc định" />
                </div>
              </div>
            </Field>
            </fieldset>
          </TabsContent>

          <TabsContent value="preview" keepMounted className="space-y-4">
            <div className="flex flex-wrap justify-end gap-1">
              {(
                [
                  ["mobile", "Điện thoại"],
                  ["tablet", "Máy tính bảng"],
                  ["laptop", "Laptop"],
                  ["full", "Đầy đủ"],
                ] as const
              ).map(([value, label]) => (
                <Button
                  key={value}
                  type="button"
                  size="sm"
                  variant={device === value ? "secondary" : "outline"}
                  onClick={() => setDevice(value)}
                >
                  {label}
                </Button>
              ))}
            </div>
            <div className={`mx-auto space-y-4 ${deviceWidth}`}>
              <div className="rounded-lg border p-4">
                <p className="text-[11px] font-medium tracking-wide text-muted-foreground">XEM TRƯỚC SEO</p>
                <p className="mt-1 text-[#1a0dab]">{seoTitle}</p>
                <p className="truncate text-sm text-[#0d652d]">{seoUrl}</p>
                <p className="mt-1 text-sm text-muted-foreground">{seoDescription}</p>
              </div>
              <article className="rounded-lg border bg-white p-5">
                {draft.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={draft.imageUrl} alt="" className="mb-4 aspect-[1200/675] w-full rounded-lg object-cover" />
                ) : null}
                <h1 className="text-2xl font-semibold">{draft.title || "Chưa có tiêu đề"}</h1>
                {draft.excerpt ? <p className="mt-2 text-sm text-muted-foreground">{draft.excerpt}</p> : null}
                <div
                  className={`mt-4 text-sm leading-7 [&_h2]:mt-4 [&_h2]:text-xl [&_h2]:font-semibold [&_img]:my-3 [&_img]:max-w-full [&_li]:ml-5 [&_ol]:list-decimal [&_p]:mb-3 [&_ul]:list-disc ${postTableClass}`}
                  dangerouslySetInnerHTML={{
                    __html: previewHtml || "<p>Chưa có nội dung.</p>",
                  }}
                />
              </article>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function Field({
  label,
  hint,
  required,
  count,
  max,
  children,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  count?: number;
  max?: number;
  children: React.ReactNode;
}) {
  const over = count !== undefined && max !== undefined && count > max;
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-3">
        <Label>
          {label}
          {required ? <span className="text-[#ee0033]"> *</span> : null}
        </Label>
        {count !== undefined && max !== undefined ? (
          <span className={over ? "text-xs text-[#ee0033]" : "text-xs text-muted-foreground"}>
            {count}/{max}
          </span>
        ) : null}
      </div>
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
      {children}
    </div>
  );
}
