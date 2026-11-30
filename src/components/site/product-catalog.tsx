"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  fetchPublishedProducts,
  productErrorMessage,
  type ProductRow,
} from "@/lib/products";

export function ProductCatalog() {
  const [rows, setRows] = useState<ProductRow[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    fetchPublishedProducts().then(({ data, error: fetchError }) => {
      if (!mounted) return;

      if (fetchError) {
        setError(productErrorMessage(fetchError));
        setRows([]);
      } else {
        const products = (data ?? []) as ProductRow[];
        setRows(products);
        setSelectedId(products[0]?.id ?? null);
      }

      setLoading(false);
    });

    return () => {
      mounted = false;
    };
  }, []);

  const selected = rows.find((row) => row.id === selectedId) ?? null;

  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Skeleton className="h-36 w-full" />
        <Skeleton className="h-36 w-full" />
        <Skeleton className="h-36 w-full" />
      </div>
    );
  }

  if (error) {
    return (
      <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
        {error}
      </p>
    );
  }

  if (rows.length === 0) {
    return (
      <p className="rounded-xl border p-4 text-sm text-muted-foreground">
        Chưa có sản phẩm đang bán. Trong admin, đặt trạng thái Đang bán rồi lưu
        lại.
      </p>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((row) => {
          const active = row.id === selected?.id;
          return (
            <button
              key={row.id}
              type="button"
              onClick={() => setSelectedId(row.id)}
              className={`rounded-xl border p-4 text-left transition-colors ${
                active
                  ? "border-[#ee0033] bg-[#ee0033]/5"
                  : "hover:bg-muted/60"
              }`}
            >
              {row.category ? (
                <Badge variant="secondary">{row.category}</Badge>
              ) : null}
              <div className="mt-2 font-medium">{row.name}</div>
              <div className="mt-1 text-sm text-[#ee0033]">{row.price}</div>
            </button>
          );
        })}
      </div>

      {selected ? (
        <article className="rounded-xl border p-5 sm:p-6">
          <p className="text-sm text-muted-foreground">
            {selected.category || "Sản phẩm"}
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight">
            {selected.name}
          </h2>
          <p className="mt-2 text-lg font-medium text-[#ee0033]">
            {selected.price}
          </p>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/90">
            {selected.description ? (
              selected.description.split(/\n+/).map((paragraph, index) => (
                <p key={`${index}-${paragraph}`}>{paragraph}</p>
              ))
            ) : (
              <p className="text-muted-foreground">Chưa có bài viết.</p>
            )}
          </div>
        </article>
      ) : null}
    </div>
  );
}
