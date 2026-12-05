import type { Metadata } from "next";
import { Suspense } from "react";
import { PromoEditorFromQuery } from "@/components/admin/promo-editor-from-query";

export const metadata: Metadata = {
  title: "Sửa ưu đãi",
};

export default function AdminEditPromoPage() {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Đang mở ưu đãi…</p>}>
      <PromoEditorFromQuery />
    </Suspense>
  );
}
