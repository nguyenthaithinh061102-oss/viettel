"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PackageForm } from "@/components/admin/package-form";
import type { ServicePackage } from "@/lib/content/types";
import {
  fetchPackageEdits,
  packageEditErrorMessage,
  packageFromStoredEdit,
  type PackageEdit,
} from "@/lib/package-edits";

export function PackageFormFromQuery() {
  const slug = useSearchParams().get("slug") ?? "";
  const [item, setItem] = useState<ServicePackage | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    fetchPackageEdits().then(({ data, error: fetchError }) => {
      if (!mounted) return;
      if (fetchError) {
        setError(packageEditErrorMessage(fetchError));
        setReady(true);
        return;
      }
      const edit = ((data ?? []) as PackageEdit[]).find((row) => row.slug === slug);
      if (edit) setItem(packageFromStoredEdit(edit));
      setReady(true);
    });

    return () => {
      mounted = false;
    };
  }, [slug]);

  if (!slug) {
    return <p className="text-sm text-muted-foreground">Không tìm thấy gói cước.</p>;
  }
  if (!ready) {
    return <p className="text-sm text-muted-foreground">Đang mở gói cước…</p>;
  }
  if (error) {
    return <p className="text-sm text-destructive">{error}</p>;
  }
  if (!item) {
    return <p className="text-sm text-muted-foreground">Không tìm thấy gói cước.</p>;
  }

  return <PackageForm item={item} />;
}
