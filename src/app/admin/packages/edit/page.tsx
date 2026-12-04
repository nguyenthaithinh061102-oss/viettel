import type { Metadata } from "next";
import { Suspense } from "react";
import { PackageFormFromQuery } from "@/components/admin/package-form-from-query";

export const metadata: Metadata = {
  title: "Sửa gói cước",
};

export default function AdminEditPackageQueryPage() {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Đang mở gói cước…</p>}>
      <PackageFormFromQuery />
    </Suspense>
  );
}
