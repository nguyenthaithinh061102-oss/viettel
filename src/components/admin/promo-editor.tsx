"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ArrowLeft, Eye, PenLine } from "lucide-react";
import { useAdminAccess } from "@/components/admin/admin-access";
import { AdminImageField } from "@/components/admin/admin-image-field";
import { AdminSelect } from "@/components/admin/admin-select";
import { toast } from "@/components/admin/admin-toast";
import { PostRichEditor } from "@/components/admin/post-rich-editor";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { todayDate } from "@/lib/admin-timestamps";
import { getAdminTypeOptions } from "@/lib/data";
import { markdownToHtml, postTableClass, sanitizePostHtml, textToHtml } from "@/lib/post-body";
import { loadAdminPromos, saveAdminPromo } from "@/lib/promo-edits";
import type { AdminPromo, AdminPromoGroup } from "@/types";

const groupOptions = getAdminTypeOptions("promo-group");

type Draft = {
  title: string;
  group: AdminPromoGroup;
  excerpt: string;
  imageUrl: string;
  content: string;
  editor: "markdown" | "rich";
  view: "edit" | "preview" | "split";
};

const emptyDraft: Draft = {
  title: "",
  group: "wifi-6",
  excerpt: "",
  imageUrl: "",
  content: "",
  editor: "rich",
  view: "edit",
};

function draftFromPromo(item: AdminPromo): Draft {
  return {
    ...emptyDraft,
    title: item.title,
    group: item.group,
    excerpt: item.description,
    imageUrl: item.imageUrl,
    content: textToHtml(item.content || ""),
  };
}

export function PromoEditor({ promoId }: { promoId?: string }) {
  const router = useRouter();
  const { canEdit } = useAdminAccess();
  const isEdit = Boolean(promoId);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [saved, setSaved] = useState(emptyDraft);
  const [existing, setExisting] = useState<AdminPromo | null>(null);
  const [loading, setLoading] = useState(isEdit);
  const [missing, setMissing] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState("compose");
  const [device, setDevice] = useState<"mobile" | "tablet" | "laptop" | "full">("laptop");

  useEffect(() => {
    if (!promoId) return;
    let mounted = true;
    loadAdminPromos().then(({ items, error }) => {
      if (!mounted) return;
      if (error) {
        setLoadError(error);
        setLoading(false);
        return;
      }
      const found = items.find((item) => item.id === promoId) ?? null;
      if (!found) {
        setMissing(true);
      } else {
        const next = draftFromPromo(found);
        setExisting(found);
        setDraft(next);
        setSaved(next);
      }
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, [promoId]);

  const dirty = useMemo(() => JSON.stringify(draft) !== JSON.stringify(saved), [draft, saved]);
  const previewHtml = sanitizePostHtml(
    draft.editor === "markdown" ? markdownToHtml(draft.content) : draft.content
  );

  function patch(next: Partial<Draft>) {
    setDraft((current) => ({ ...current, ...next }));
  }

  async function persist() {
    const title = draft.title.trim();
    if (!title) {
      toast({ title: "Chưa có tiêu đề", description: "Nhập tiêu đề ưu đãi trước khi lưu.", tone: "destructive" });
      return;
    }
    setSaving(true);
    const now = todayDate();
    const savedPromo = await saveAdminPromo(
      {
        id: existing?.id ?? `promo-${Date.now()}`,
        title,
        description: draft.excerpt.trim(),
        group: draft.group,
        imageUrl: draft.imageUrl.trim(),
        content: sanitizePostHtml(
          draft.editor === "markdown" ? markdownToHtml(draft.content) : draft.content
        ),
        createdAt: existing?.createdAt ?? now,
        updatedAt: now,
      },
      existing?.group
    );
    setSaving(false);
    if (savedPromo.error) {
      toast({
        title: "Chưa lưu được ưu đãi",
        description: savedPromo.error.message,
        tone: "destructive",
      });
      return;
    }
    toast({ title: "Đã lưu ưu đãi", description: "Ưu đãi đã hiện trên website theo nhóm đã chọn." });
    router.push("/admin/promos");
  }

  if (loading) {
    return <p className="text-sm text-muted-foreground">Đang mở ưu đãi…</p>;
  }

  if (loadError || missing) {
    return (
      <div className="space-y-4">
        <Button variant="outline" size="sm" nativeButton={false} render={<Link href="/admin/promos" />}>
          Quay lại
        </Button>
        <p className="rounded-xl bg-white p-4 text-sm text-[#ee0033] ring-1 ring-[#ee0033]/20">
          {loadError ?? "Không tìm thấy ưu đãi này."}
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
            <Link href="/admin/promos" className="hover:underline">
              Ưu đãi
            </Link>
            <span> / {isEdit ? "Sửa ưu đãi" : "Ưu đãi mới"}</span>
            {dirty ? <span className="ml-2 text-amber-700">Có thay đổi chưa lưu</span> : null}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Soạn như một bài viết: tiêu đề, ảnh bìa, tóm tắt và nội dung. Ưu đãi đã lưu hiện theo nhóm trên website.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" nativeButton={false} render={<Link href="/admin/promos" />}>
            <ArrowLeft className="size-4" />
            Quay lại
          </Button>
          {canEdit ? (
            <Button
              type="button"
              className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
              disabled={saving}
              onClick={() => void persist()}
            >
              {saving ? "Đang lưu…" : "Lưu ưu đãi"}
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
            <TabsTrigger value="preview">
              <Eye />
              Xem trước
            </TabsTrigger>
          </TabsList>

          <TabsContent value="compose" keepMounted className="space-y-5">
            <fieldset disabled={!canEdit} className="min-w-0 space-y-5 border-0 p-0">
              <Field label="Tiêu đề" hint="Tên ưu đãi hiện trên website." required>
                <Input
                  value={draft.title}
                  onChange={(event) => patch({ title: event.target.value })}
                  placeholder="Ví dụ: Lắp 12 tháng tặng 1 tháng"
                />
              </Field>
              <Field label="Nhóm" hint="Ưu đãi hiện trong nhóm này trên trang Internet, Truyền hình hoặc Camera." required>
                <AdminSelect
                  value={draft.group}
                  onValueChange={(value) => patch({ group: value as AdminPromoGroup })}
                  options={groupOptions}
                />
              </Field>
              <Field label="Tóm tắt" hint="Một câu ngắn trên thẻ ưu đãi.">
                <Textarea
                  value={draft.excerpt}
                  onChange={(event) => patch({ excerpt: event.target.value })}
                  rows={3}
                  placeholder="Tóm tắt ngắn…"
                />
              </Field>
              <AdminImageField
                id="promo-cover"
                label="Ảnh bìa"
                hint="Ảnh bìa tỷ lệ 1200 × 675. Hiện trên thẻ ưu đãi."
                slot="card"
                variant="cover"
                value={draft.imageUrl}
                onChange={(value) => patch({ imageUrl: value })}
              />
              <Field label="Nội dung" hint="Soạn nội dung ưu đãi như một bài viết.">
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
            <article className={`mx-auto rounded-lg border bg-white p-5 ${deviceWidth}`}>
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
  children,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label>
        {label}
        {required ? <span className="text-[#ee0033]"> *</span> : null}
      </Label>
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
      {children}
    </div>
  );
}
