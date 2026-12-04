"use client";

import { PackageGrid } from "@/components/site/package-grid";
import { useCustomPackages } from "@/components/site/package-edits-provider";
import type { PackageCategory } from "@/lib/content";

const title: Record<PackageCategory, string> = {
  internet: "Gói Internet mới",
  "truyen-hinh": "Gói truyền hình mới",
  camera: "Gói camera mới",
};

export function AddedPackages({ category }: { category: PackageCategory }) {
  const items = useCustomPackages(category);
  if (items.length === 0) return null;

  return (
    <section className="border-b py-14">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h2 className="mb-6 text-2xl font-semibold tracking-tight">
          {title[category]}
        </h2>
        <PackageGrid items={items} />
      </div>
    </section>
  );
}
