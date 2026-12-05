import type { Metadata } from "next";
import { PromoEditor } from "@/components/admin/promo-editor";

export const metadata: Metadata = {
  title: "Thêm ưu đãi",
};

export default function AdminNewPromoPage() {
  return <PromoEditor />;
}
