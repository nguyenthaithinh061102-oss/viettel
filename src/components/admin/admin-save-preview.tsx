"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { Eye, ExternalLink, ImageIcon, Pencil, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  ADMIN_IMAGE_SLOTS,
  type AdminImageSlot,
} from "@/lib/admin-image-slots";
import { cn } from "@/lib/utils";

export type ArticlePreviewContent = {
  title: string;
  excerpt: string;
  categoryLabel: string;
  dateLabel: string;
  body: string[];
  imageUrl?: string;
};

export type PackagePreviewContent = {
  displayName: string;
  code: string;
  categoryLabel: string;
  price: string;
  headline: string;
  installFee: string;
  promo: string;
  description: string;
  imageUrl?: string;
};

export type ProductPreviewContent = {
  name: string;
  description: string;
  price: string;
  category: string;
  statusLabel: string;
  imageUrl?: string;
};

export type PromoPreviewContent = {
  title: string;
  description: string;
  groupLabel: string;
  imageUrl?: string;
};

export type SettingsPreviewContent = {
  siteName: string;
  tagline: string;
  logoUrl?: string;
  ogImageUrl?: string;
  phone: string;
  email: string;
};

export type SavePreviewPayload = {
  headline: string;
  caption?: string;
  imageUrl?: string;
  slot?: AdminImageSlot;
  href?: string;
  hrefLabel?: string;
  article?: ArticlePreviewContent;
  package?: PackagePreviewContent;
  product?: ProductPreviewContent;
  promo?: PromoPreviewContent;
  settings?: SettingsPreviewContent;
  confirmLabel?: string;
  onConfirm?: () => void;
};

let preview: SavePreviewPayload | null = null;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return preview;
}

export function showSavePreview(payload: SavePreviewPayload) {
  preview = payload;
  emit();
}

export function dismissSavePreview() {
  preview = null;
  emit();
}

function ScrollFrame({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-h-[min(70vh,36rem)] overflow-y-auto rounded-xl border bg-white shadow-lg ring-1 ring-[#ee0033]/10",
        className
      )}
    >
      {children}
    </div>
  );
}

function ArticlePreview({ article }: { article: ArticlePreviewContent }) {
  return (
    <ScrollFrame>
      <div className="bg-[#0b1220] px-4 py-8 text-white sm:px-6">
        <nav className="mb-3 flex flex-wrap items-center gap-1 text-[11px] text-white/50">
          <span>Trang chủ</span>
          <span>/</span>
          <span>Tin tức</span>
          <span>/</span>
          <span className="line-clamp-1 text-white/80">{article.title}</span>
        </nav>
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
          {article.title || "Chưa có tiêu đề"}
        </h2>
        {article.excerpt ? (
          <p className="mt-2 text-sm leading-relaxed text-white/65">
            {article.excerpt}
          </p>
        ) : null}
      </div>

      <div className="space-y-5 px-4 py-6 sm:px-6">
        {article.imageUrl ? (
          <CoverImage src={article.imageUrl} alt={article.title} />
        ) : null}
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{article.categoryLabel}</Badge>
          <time className="text-sm text-muted-foreground">
            {article.dateLabel}
          </time>
        </div>
        <div className="space-y-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
          {article.body.length > 0 ? (
            article.body.map((paragraph, index) => (
              <p key={`${index}-${paragraph.slice(0, 24)}`}>{paragraph}</p>
            ))
          ) : (
            <p className="text-muted-foreground italic">Chưa có nội dung.</p>
          )}
        </div>
        <p className="text-sm text-muted-foreground underline underline-offset-4">
          ← Quay lại tin tức
        </p>
      </div>
    </ScrollFrame>
  );
}

function PackagePreview({ item }: { item: PackagePreviewContent }) {
  const bullets = [
    item.headline ? `Tốc độ: ${item.headline}` : null,
    item.installFee || null,
    item.promo || null,
  ].filter(Boolean) as string[];

  return (
    <ScrollFrame className="bg-[#f5f6f8] p-4 sm:p-5">
      <p className="mb-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
        Thẻ gói trên website
      </p>
      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
        {item.imageUrl ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#fff7f8]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.imageUrl}
              alt={item.displayName}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        ) : null}
        <div className="space-y-2 p-4">
          <Badge variant="secondary" className="w-fit">
            {item.categoryLabel}
          </Badge>
          <h3 className="text-lg font-semibold leading-snug">
            {item.displayName || "Chưa đặt tên"}
          </h3>
          {item.code && item.code !== item.displayName ? (
            <p className="text-xs text-muted-foreground">Mã gói: {item.code}</p>
          ) : null}
          <p className="text-2xl font-semibold text-[#ee0033]">
            {item.price || "—"}
          </p>
          {item.description ? (
            <p className="text-sm text-muted-foreground">{item.description}</p>
          ) : null}
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            {bullets.map((bullet) => (
              <li key={bullet}>• {bullet}</li>
            ))}
          </ul>
          <div className="flex flex-col gap-2 pt-2">
            <div className="rounded-lg bg-[#ee0033] px-3 py-2 text-center text-sm font-medium text-white">
              Tư vấn gói này
            </div>
            <div className="rounded-lg px-3 py-2 text-center text-sm text-muted-foreground">
              Chi tiết
            </div>
          </div>
        </div>
      </div>
    </ScrollFrame>
  );
}

function ProductPreview({ item }: { item: ProductPreviewContent }) {
  return (
    <ScrollFrame className="bg-[#f5f6f8] p-4 sm:p-5">
      <p className="mb-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
        Thẻ danh mục SP
      </p>
      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
        <div className="aspect-[16/10] bg-[#fff7f8]">
          {item.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.imageUrl}
              alt={item.name}
              className="size-full object-cover"
            />
          ) : (
            <EmptyImage />
          )}
        </div>
        <div className="space-y-2 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{item.category}</Badge>
            <Badge>{item.statusLabel}</Badge>
          </div>
          <h3 className="text-lg font-semibold">{item.name || "Chưa đặt tên"}</h3>
          <p className="text-sm text-muted-foreground">
            {item.description || "Chưa có mô tả"}
          </p>
          <p className="text-xl font-semibold text-[#ee0033]">
            {item.price || "—"}
          </p>
        </div>
      </div>
    </ScrollFrame>
  );
}

function PromoPreview({ item }: { item: PromoPreviewContent }) {
  return (
    <ScrollFrame className="bg-[#f7f4f5] p-4 sm:p-5">
      <p className="mb-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
        Thẻ ưu đãi trên trang chủ
      </p>
      <article className="overflow-hidden rounded-2xl border border-[#8b0000]/25 bg-white shadow-sm">
        <div className="relative min-h-[140px] bg-gradient-to-br from-[#ee0033] via-[#c4002a] to-[#7a0019] p-5 text-white">
          {item.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.imageUrl}
              alt=""
              className="absolute inset-0 size-full object-cover opacity-35"
            />
          ) : null}
          <div className="relative">
            <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium backdrop-blur-sm">
              {item.groupLabel}
            </span>
            <p className="mt-6 text-lg font-semibold leading-snug">
              {item.title || "Chưa có tiêu đề"}
            </p>
          </div>
        </div>
        <div className="p-5">
          <p className="text-sm leading-relaxed text-[#5c5c5c]">
            {item.description || "Chưa có mô tả"}
          </p>
          <div className="mt-5 rounded-full border border-[#8b0000] px-4 py-2 text-center text-xs font-semibold tracking-wide text-[#8b0000] uppercase">
            Xem bảng giá
          </div>
        </div>
      </article>
    </ScrollFrame>
  );
}

function SettingsPreview({ item }: { item: SettingsPreviewContent }) {
  return (
    <ScrollFrame>
      <div className="border-b border-white/10 bg-[#0b1220] px-4 py-4 text-white sm:px-5">
        <p className="mb-3 text-[11px] tracking-wide text-white/50 uppercase">
          Header website
        </p>
        <div className="flex items-center gap-3">
          {item.logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.logoUrl}
              alt={item.siteName}
              className="h-8 max-w-[120px] object-contain"
            />
          ) : (
            <span className="flex size-8 items-center justify-center rounded-md bg-[#ee0033] text-sm font-bold">
              {(item.siteName || "V").slice(0, 1)}
            </span>
          )}
          <div>
            <p className="font-semibold">{item.siteName || "Viettel"}</p>
            <p className="text-xs text-white/60">
              {item.tagline || "Khẩu hiệu website"}
            </p>
          </div>
        </div>
        <p className="mt-3 text-xs text-white/50">
          {item.phone} · {item.email}
        </p>
      </div>

      <div className="space-y-3 bg-[#f5f6f8] p-4 sm:p-5">
        <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
          Xem trước chia sẻ (Open Graph)
        </p>
        <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
          <div className="aspect-[1.91/1] bg-[#fff7f8]">
            {item.ogImageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={item.ogImageUrl}
                alt="Open Graph"
                className="size-full object-cover"
              />
            ) : (
              <EmptyImage />
            )}
          </div>
          <div className="space-y-1 border-t px-3 py-2.5">
            <p className="truncate text-[11px] text-muted-foreground uppercase">
              Website
            </p>
            <p className="truncate text-sm font-semibold">
              {item.siteName || "Viettel"}
            </p>
            <p className="line-clamp-2 text-xs text-muted-foreground">
              {item.tagline}
            </p>
          </div>
        </div>
      </div>
    </ScrollFrame>
  );
}

function CoverImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="overflow-hidden rounded-lg bg-[#fff7f8] ring-1 ring-[#ee0033]/10">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="aspect-[1200/675] w-full object-cover" />
    </div>
  );
}

function PreviewStage({
  slot,
  imageUrl,
  caption,
}: {
  slot: AdminImageSlot;
  imageUrl?: string;
  caption?: string;
}) {
  const fit = ADMIN_IMAGE_SLOTS[slot].objectFit;

  if (slot === "og") {
    return (
      <div className="overflow-hidden rounded-xl border bg-white shadow-lg ring-1 ring-black/5">
        <div className="aspect-[1.91/1] bg-[#f5f6f8]">
          {imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageUrl}
              alt={caption ?? "Open Graph"}
              className="size-full object-cover"
            />
          ) : (
            <EmptyImage />
          )}
        </div>
        <div className="space-y-1 border-t px-3 py-2.5">
          <p className="truncate text-[11px] text-muted-foreground uppercase">
            Website
          </p>
          <p className="truncate text-sm font-semibold">
            {caption || "Xem trước chia sẻ mạng xã hội"}
          </p>
        </div>
      </div>
    );
  }

  if (slot === "hero" || slot === "logo") {
    return (
      <div className="flex items-center justify-center rounded-xl border bg-[#0b1220] px-8 py-10 shadow-lg">
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={caption ?? "Ảnh"}
            className={cn(
              "object-contain",
              slot === "logo" ? "max-h-16 max-w-[220px]" : "max-h-56 max-w-xs"
            )}
          />
        ) : (
          <EmptyImage light />
        )}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-lg ring-1 ring-[#ee0033]/10">
      <div className="aspect-[4/3] bg-[#fff7f8]">
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={caption ?? "Ảnh"}
            className={cn(
              "size-full",
              fit === "contain" ? "object-contain" : "object-cover"
            )}
          />
        ) : (
          <EmptyImage />
        )}
      </div>
      {caption ? (
        <div className="border-t px-3 py-2.5">
          <p className="truncate text-sm font-medium">{caption}</p>
        </div>
      ) : null}
    </div>
  );
}

function EmptyImage({ light }: { light?: boolean }) {
  return (
    <div
      className={cn(
        "flex size-full min-h-24 flex-col items-center justify-center gap-2",
        light ? "text-white/50" : "text-[#ee0033]/50"
      )}
    >
      <ImageIcon className="size-8" />
      <span className="text-xs">Chưa có ảnh</span>
    </div>
  );
}

function PreviewBody({ item }: { item: SavePreviewPayload }) {
  if (item.article) return <ArticlePreview article={item.article} />;
  if (item.package) return <PackagePreview item={item.package} />;
  if (item.product) return <ProductPreview item={item.product} />;
  if (item.promo) return <PromoPreview item={item.promo} />;
  if (item.settings) return <SettingsPreview item={item.settings} />;
  return (
    <PreviewStage
      slot={item.slot ?? "card"}
      imageUrl={item.imageUrl}
      caption={item.caption}
    />
  );
}

export function AdminSavePreviewHost() {
  const item = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  const open = Boolean(item);
  const canConfirm = Boolean(item?.onConfirm);
  const isRich = Boolean(
    item?.article ||
      item?.package ||
      item?.product ||
      item?.promo ||
      item?.settings
  );

  function handleConfirm() {
    const confirm = item?.onConfirm;
    dismissSavePreview();
    confirm?.();
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) dismissSavePreview();
      }}
    >
      <DialogContent
        className={cn(
          "z-[80] overflow-hidden",
          isRich ? "sm:max-w-2xl" : "sm:max-w-md"
        )}
      >
        <DialogHeader>
          <div className="mb-1 flex items-center gap-2 text-[#ee0033]">
            <Eye className="size-5" />
            <span className="text-xs font-semibold tracking-wide uppercase">
              Xem trước
            </span>
          </div>
          <DialogTitle>{item?.headline ?? "Xem trước"}</DialogTitle>
          <DialogDescription>
            {isRich
              ? "Bố cục giống giao diện công khai — kiểm tra rồi lưu hoặc chỉnh sửa."
              : canConfirm
                ? "Kiểm tra ảnh đã ổn chưa. Hài lòng thì lưu — chưa ổn thì chỉnh sửa tiếp."
                : "Xem ảnh sẽ hiển thị thế nào trên giao diện."}
          </DialogDescription>
        </DialogHeader>

        {item ? <PreviewBody item={item} /> : null}

        <DialogFooter className="flex-col gap-2 sm:flex-row sm:justify-between">
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" onClick={dismissSavePreview}>
              <Pencil className="size-4" />
              {canConfirm ? "Chỉnh sửa" : "Đóng"}
            </Button>
            {item?.href ? (
              <Button
                type="button"
                variant="outline"
                nativeButton={false}
                render={
                  <Link href={item.href} target="_blank" rel="noreferrer" />
                }
              >
                <ExternalLink className="size-4" />
                {item.hrefLabel ?? "Xem trang mẫu"}
              </Button>
            ) : null}
          </div>
          {canConfirm ? (
            <Button
              type="button"
              className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
              onClick={handleConfirm}
            >
              <Save className="size-4" />
              {item?.confirmLabel ?? "Lưu"}
            </Button>
          ) : null}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
