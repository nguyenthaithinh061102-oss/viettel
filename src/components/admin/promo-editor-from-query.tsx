"use client";

import { useSearchParams } from "next/navigation";
import { PromoEditor } from "@/components/admin/promo-editor";

export function PromoEditorFromQuery() {
  const id = useSearchParams().get("id")?.trim() || undefined;
  return <PromoEditor promoId={id} />;
}
