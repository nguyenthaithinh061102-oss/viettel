import { getPackageDisplayName } from "@/lib/content";
import { packages } from "@/lib/content/packages";
import type {
  InstallPromo,
  PackageCategory,
  ServicePackage,
} from "@/lib/content/types";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export type PackageEditDetails = {
  promo?: string;
  price_note?: string;
  headline?: string;
  install_fee?: string;
  features?: string;
  conditions?: string;
  area_zone?: string;
  equipment?: string;
  standalone?: string;
  combo_entertainment_app?: string;
  combo_entertainment_box?: string;
  combo_premium_app?: string;
  combo_premium_box?: string;
  domestic_bandwidth?: string;
  international_bandwidth?: string;
  ip_type?: string;
  items?: InstallPromo[];
  custom?: boolean;
  category?: "internet" | "tv" | "camera";
  code?: string;
  image_url?: string;
  hidden?: boolean;
};

export type PackageEdit = {
  slug: string;
  display_name: string;
  price: string;
  description: string;
  details: PackageEditDetails;
  updated_at?: string;
};

const columns = "slug, display_name, price, description, details, updated_at";

function text(value: string | undefined, fallback: string) {
  const next = value?.trim();
  return next ? next : fallback;
}

function lines(value: string | undefined, fallback: string[]) {
  const next = (value ?? "")
    .split(/\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  return next.length > 0 ? next : fallback;
}

export function packageEditErrorMessage(error: { code?: string; message: string }) {
  if (error.code === "42703") {
    return "Thiếu cột chi tiết. Mở SQL Editor và chạy file supabase/migrations/006_package_edit_details.sql.";
  }

  if (error.code === "42501" || error.code === "PGRST301") {
    return "Chưa có quyền lưu. Mở SQL Editor và chạy file supabase/migrations/005_package_edits.sql.";
  }

  if (error.code === "PGRST205" || error.code === "42P01") {
    return "Chưa có bảng sửa gói cước. Mở SQL Editor và chạy file supabase/migrations/005_package_edits.sql, rồi chạy 006_package_edit_details.sql.";
  }

  return error.message;
}

export function applyPackageEdit(
  item: ServicePackage,
  edit: PackageEdit | null | undefined
): ServicePackage {
  if (!edit) return item;
  const details = edit.details ?? {};
  const pricing = item.internetPricing;

  return {
    ...item,
    name: text(details.code, item.name),
    imageUrl: text(details.image_url, item.imageUrl ?? "") || undefined,
    price: text(edit.price, item.price),
    description: text(edit.description, item.description),
    displayName: text(edit.display_name, item.displayName ?? ""),
    promo: text(details.promo, item.promo ?? ""),
    priceNote: text(details.price_note, item.priceNote ?? ""),
    headline: text(details.headline, item.headline),
    installFee: text(details.install_fee, item.installFee),
    features: lines(details.features, item.features),
    conditions: lines(details.conditions, item.conditions),
    internetPricing: pricing
      ? {
          ...pricing,
          areaZone: text(details.area_zone, pricing.areaZone ?? ""),
          equipment: text(details.equipment, pricing.equipment),
          standalone: text(details.standalone, pricing.standalone),
          domesticBandwidth: text(
            details.domestic_bandwidth,
            pricing.domesticBandwidth ?? ""
          ),
          internationalBandwidth: text(
            details.international_bandwidth,
            pricing.internationalBandwidth ?? ""
          ),
          ipType: text(details.ip_type, pricing.ipType ?? ""),
          comboEntertainment: pricing.comboEntertainment
            ? {
                app: text(
                  details.combo_entertainment_app,
                  pricing.comboEntertainment.app
                ),
                box: text(
                  details.combo_entertainment_box,
                  pricing.comboEntertainment.box
                ),
              }
            : undefined,
          comboPremium: pricing.comboPremium
            ? {
                app: text(details.combo_premium_app, pricing.comboPremium.app),
                box: text(details.combo_premium_box, pricing.comboPremium.box),
              }
            : undefined,
        }
      : pricing,
  };
}

export function customPackageFromEdit(edit: PackageEdit): ServicePackage | null {
  const details = edit.details ?? {};
  if (!details.custom) return null;
  if (
    details.category !== "internet" &&
    details.category !== "tv" &&
    details.category !== "camera"
  ) {
    return null;
  }

  const features = (details.features ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  const conditions = (details.conditions ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  return {
    slug: edit.slug,
    category: details.category,
    name: details.code || edit.display_name,
    displayName: edit.display_name,
    price: edit.price,
    priceNote: details.price_note,
    headline: details.headline || edit.display_name,
    installFee: details.install_fee || "",
    promo: details.promo,
    description: edit.description,
    features: features.length > 0 ? features : edit.description ? [edit.description] : [],
    conditions,
    internetPricing:
      details.category === "internet"
        ? {
            equipment: details.equipment ?? "",
            standalone: details.standalone ?? "",
            areaZone: details.area_zone ?? "",
            comboEntertainment: {
              app: details.combo_entertainment_app ?? "",
              box: details.combo_entertainment_box ?? "",
            },
            comboPremium: {
              app: details.combo_premium_app ?? "",
              box: details.combo_premium_box ?? "",
            },
            ipType: details.ip_type || undefined,
            domesticBandwidth: details.domestic_bandwidth || undefined,
            internationalBandwidth: details.international_bandwidth || undefined,
          }
        : undefined,
  };
}

export function toPackageEdit(item: ServicePackage): PackageEdit {
  const pricing = item.internetPricing;

  return {
    slug: item.slug,
    display_name: getPackageDisplayName(item),
    price: item.price,
    description: item.description,
    details: {
      promo: item.promo ?? "",
      price_note: item.priceNote ?? "",
      headline: item.headline,
      install_fee: item.installFee,
      features: item.features.join("\n"),
      conditions: item.conditions.join("\n"),
      code: item.name,
      category: storedCategory(item.category),
      image_url: item.imageUrl ?? "",
      area_zone: pricing?.areaZone ?? "",
      equipment: pricing?.equipment ?? "",
      standalone: pricing?.standalone ?? "",
      combo_entertainment_app: pricing?.comboEntertainment?.app ?? "",
      combo_entertainment_box: pricing?.comboEntertainment?.box ?? "",
      combo_premium_app: pricing?.comboPremium?.app ?? "",
      combo_premium_box: pricing?.comboPremium?.box ?? "",
      domestic_bandwidth: pricing?.domesticBandwidth ?? "",
      international_bandwidth: pricing?.internationalBandwidth ?? "",
      ip_type: pricing?.ipType ?? "",
    },
  };
}

function storedCategory(
  category: PackageCategory
): PackageEditDetails["category"] {
  if (category === "truyen-hinh") return "tv";
  return category;
}

export async function seedCatalogPackageEdits() {
  const supabase = createSupabaseBrowserClient();
  const { data, error } = await supabase.from("package_edits").select("slug");
  if (error) return { error, inserted: 0 };

  const existing = new Set((data ?? []).map((row) => row.slug as string));
  const rows = packages
    .filter((item) => !existing.has(item.slug))
    .map((item) => {
      const edit = toPackageEdit(item);
      return {
        slug: edit.slug,
        display_name: edit.display_name,
        price: edit.price,
        description: edit.description,
        details: edit.details,
      };
    });

  if (rows.length === 0) return { error: null, inserted: 0 };

  const { error: insertError } = await supabase
    .from("package_edits")
    .insert(rows);

  return { error: insertError, inserted: insertError ? 0 : rows.length };
}

export async function hidePackageEdits(slugs: string[]) {
  const supabase = createSupabaseBrowserClient();
  const { data, error } = await supabase
    .from("package_edits")
    .select(columns)
    .in("slug", slugs);
  if (error) return { error };

  const bySlug = new Map(
    ((data ?? []) as PackageEdit[]).map((row) => [row.slug, row])
  );
  for (const slug of slugs) {
    const row = bySlug.get(slug);
    const saved = await savePackageEdit({
      slug,
      display_name: row?.display_name ?? "",
      price: row?.price ?? "",
      description: row?.description ?? "",
      details: { ...(row?.details ?? {}), hidden: true },
    });
    if (saved.error) return saved;
  }
  return { error: null };
}

export async function fetchPackageEdits() {
  const supabase = createSupabaseBrowserClient();
  return supabase.from("package_edits").select(columns);
}

export async function savePackageEdit(edit: PackageEdit) {
  const supabase = createSupabaseBrowserClient();
  return supabase.from("package_edits").upsert({
    slug: edit.slug,
    display_name: edit.display_name,
    price: edit.price,
    description: edit.description,
    details: edit.details,
    updated_at: new Date().toISOString(),
  });
}
