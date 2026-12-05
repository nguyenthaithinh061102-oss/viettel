import { packageDisplayNames } from "@/lib/content/package-display-names";
import { packages } from "@/lib/content/packages";
import type { PackageCategory, ServicePackage } from "@/lib/content/types";
import type { ProductInput } from "@/lib/products";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const categoryLabel: Record<PackageCategory, string> = {
  internet: "Internet",
  "truyen-hinh": "Truyền hình",
  camera: "Camera",
};

function toProduct(item: ServicePackage): ProductInput {
  const name =
    item.displayName ?? packageDisplayNames[item.slug] ?? item.name;
  const description = [
    item.description,
    item.headline ? `Thông số: ${item.headline}` : "",
    item.priceNote ?? "",
    item.features.length > 0 ? item.features.join("\n") : "",
  ]
    .filter(Boolean)
    .join("\n");

  return {
    name,
    price: item.price,
    description,
    category: categoryLabel[item.category],
    status: "active",
  };
}

export async function importCatalogProducts() {
  const supabase = createSupabaseBrowserClient();
  const { data: existing, error } = await supabase.from("products").select("name");

  if (error) {
    return { inserted: 0, error };
  }

  const names = new Set((existing ?? []).map((row) => row.name));
  const rows = packages.map(toProduct).filter((row) => !names.has(row.name));

  if (rows.length === 0) {
    return { inserted: 0, error: null };
  }

  const { error: insertError } = await supabase.from("products").insert(rows);
  return { inserted: insertError ? 0 : rows.length, error: insertError };
}
