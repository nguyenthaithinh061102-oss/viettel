import { getPackageDisplayName } from "@/lib/content";
import { packages } from "@/lib/content/packages";
import type {
  InstallPromo,
  PackageCategory,
  ServicePackage,
} from "@/lib/content/types";
import { isAcceptablePrice, priceErrorText } from "@/lib/money";
import { plainDataError } from "@/lib/plain-error";

async function getClient() {
  const { createSupabaseBrowserClient } = await import("@/lib/supabase/client");
  return createSupabaseBrowserClient();
}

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
  series?: string;
  device_count?: string;
};

export type PackageSource = "goi-cuoc" | "uu-dai";

export type PackageEdit = {
  slug: string;
  display_name: string;
  price: string;
  description: string;
  details: PackageEditDetails;
  source?: PackageSource;
  updated_at?: string;
};

const columns = "slug, display_name, price, description, details, updated_at";

export function packageEditSource(row: {
  slug: string;
  source?: string | null;
}): PackageSource {
  if (row.source === "uu-dai" || row.source === "goi-cuoc") return row.source;
  return row.slug.startsWith("__promo_") ? "uu-dai" : "goi-cuoc";
}

function missingSourceColumn(error: { code?: string; message?: string } | null) {
  if (!error) return false;
  const message = error.message ?? "";
  return (
    error.code === "42703" ||
    error.code === "PGRST204" ||
    message.includes("'source'") ||
    message.includes("package_edits.source")
  );
}

function text(value: string | undefined, fallback: string) {
  const next = value?.trim();
  return next ? next : fallback;
}

function comboPrice(app?: string, box?: string) {
  const nextApp = app?.trim() ?? "";
  const nextBox = box?.trim() ?? "";
  if (!nextApp && !nextBox) return undefined;
  return { app: nextApp, box: nextBox };
}

function lines(value: string | undefined, fallback: string[]) {
  const next = (value ?? "")
    .split(/\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  return next.length > 0 ? next : fallback;
}

export function packageEditErrorMessage(error: { code?: string; message: string }) {
  if (error.code === "42501" || error.code === "PGRST301") {
    return "Bạn chưa được phép lưu hoặc xóa gói cước.";
  }

  if (
    error.code === "42703" ||
    error.code === "PGRST204" ||
    error.code === "PGRST205" ||
    error.code === "42P01"
  ) {
    return "Danh sách gói cước chưa sẵn sàng. Hãy báo người phụ trách website.";
  }

  return plainDataError(error, "gói cước");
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
          series: text(details.series, pricing.series ?? ""),
          deviceCount: text(details.device_count, pricing.deviceCount ?? ""),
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
    category: details.category === "camera" ? "camera" : details.category === "tv" ? "truyen-hinh" : "internet",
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
            comboEntertainment: comboPrice(
              details.combo_entertainment_app,
              details.combo_entertainment_box
            ),
            comboPremium: comboPrice(
              details.combo_premium_app,
              details.combo_premium_box
            ),
            ipType: details.ip_type || undefined,
            domesticBandwidth: details.domestic_bandwidth || undefined,
            internationalBandwidth: details.international_bandwidth || undefined,
            series: details.series?.trim() || undefined,
            deviceCount: details.device_count?.trim() || undefined,
          }
        : undefined,
  };
}

function asPackageCategory(value: string | undefined): PackageCategory {
  if (value === "tv" || value === "truyen-hinh") return "truyen-hinh";
  if (value === "camera") return "camera";
  return "internet";
}

/** Gói cước dựng hoàn toàn từ một dòng package_edits. Bỏ qua ưu đãi. */
export function packageFromStoredEdit(edit: PackageEdit): ServicePackage | null {
  if (packageEditSource(edit) === "uu-dai" || edit.slug.startsWith("__")) {
    return null;
  }
  const details = edit.details ?? {};
  const category = asPackageCategory(details.category);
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
    category,
    name: details.code || edit.display_name || edit.slug,
    displayName: edit.display_name,
    price: edit.price,
    priceNote: details.price_note,
    headline: details.headline || edit.display_name || edit.slug,
    installFee: details.install_fee || "",
    promo: details.promo,
    description: edit.description,
    features: features.length > 0 ? features : edit.description ? [edit.description] : [],
    conditions,
    imageUrl: details.image_url || undefined,
    internetPricing: {
      equipment: details.equipment ?? "",
      standalone: details.standalone ?? "",
      areaZone: details.area_zone ?? "",
      comboEntertainment: comboPrice(
        details.combo_entertainment_app,
        details.combo_entertainment_box
      ),
      comboPremium: comboPrice(
        details.combo_premium_app,
        details.combo_premium_box
      ),
      ipType: details.ip_type || undefined,
      domesticBandwidth: details.domestic_bandwidth || undefined,
      internationalBandwidth: details.international_bandwidth || undefined,
      series: details.series?.trim() || undefined,
      deviceCount: details.device_count?.trim() || undefined,
    },
  };
}

export function toPackageEdit(item: ServicePackage): PackageEdit {
  const pricing = item.internetPricing;

  return {
    slug: item.slug,
    display_name: getPackageDisplayName(item),
    price: item.price,
    description: item.description,
    source: "goi-cuoc",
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
      series: pricing?.series ?? "",
      device_count: pricing?.deviceCount ?? "",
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
  const supabase = await getClient();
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
        source: "goi-cuoc" as const,
      };
    });

  if (rows.length === 0) return { error: null, inserted: 0 };

  const inserted = await supabase.from("package_edits").insert(rows);
  if (!missingSourceColumn(inserted.error)) {
    return { error: inserted.error, inserted: inserted.error ? 0 : rows.length };
  }

  const legacy = rows.map(({ source: _source, ...row }) => row);
  const again = await supabase.from("package_edits").insert(legacy);
  return { error: again.error, inserted: again.error ? 0 : legacy.length };
}

export async function deletePackageEdits(slugs: string[]) {
  if (slugs.length === 0) return { error: null };
  packageEditCache = null;
  const supabase = await getClient();
  const deleted = await supabase.from("package_edits").delete().in("slug", slugs);
  return { error: deleted.error };
}

type PackageEditResult = {
  data: PackageEdit[] | null;
  error: { code?: string; message: string } | null;
};

let packageEditCache: { at: number; result: PackageEditResult } | null = null;
let packageEditPending: Promise<PackageEditResult> | null = null;

function rememberPackageEdits(result: PackageEditResult) {
  packageEditCache = { at: Date.now(), result };
  return result;
}

export function fetchPackageEdits() {
  if (packageEditCache && Date.now() - packageEditCache.at < 2000) {
    return Promise.resolve(packageEditCache.result);
  }
  if (packageEditPending) return packageEditPending;
  packageEditPending = loadPackageEdits().finally(() => {
    packageEditPending = null;
  });
  return packageEditPending;
}

function withoutHideFlags(row: PackageEdit): PackageEdit {
  const details = row.details as PackageEditDetails & {
    hidden?: boolean;
    removed?: boolean;
  };
  if (!details?.hidden && !details?.removed) return row;
  const next = { ...details };
  delete next.hidden;
  delete next.removed;
  return { ...row, details: next };
}

export async function clearPackageHideFlags(rows: PackageEdit[]) {
  const marked = rows.filter((row) => {
    const details = row.details as { hidden?: boolean; removed?: boolean };
    return details?.hidden || details?.removed;
  });
  if (marked.length === 0) return;

  const supabase = await getClient();
  const { data } = await supabase.auth.getSession();
  if (!data.session) return;

  await Promise.all(
    marked.map((row) => {
      const clean = withoutHideFlags(row);
      return supabase
        .from("package_edits")
        .update({ details: clean.details })
        .eq("slug", row.slug);
    })
  );
  packageEditCache = null;
}

async function loadPackageEdits(): Promise<PackageEditResult> {
  const supabase = await getClient();
  const result = await supabase.from("package_edits").select(columns);
  if (result.error) return rememberPackageEdits({ data: null, error: result.error });
  const data = ((result.data ?? []) as PackageEdit[]).map((row) =>
    withoutHideFlags({
      ...row,
      source: packageEditSource(row),
    })
  );
  void clearPackageHideFlags((result.data ?? []) as PackageEdit[]);
  return rememberPackageEdits({ data, error: null });
}

export async function savePackageEdit(edit: PackageEdit) {
  const source = edit.source ?? packageEditSource(edit);
  if (source !== "uu-dai" && !edit.slug.startsWith("__") && !isAcceptablePrice(edit.price)) {
    return { data: null, error: { message: priceErrorText } };
  }

  const supabase = await getClient();
  const row = {
    slug: edit.slug,
    display_name: edit.display_name,
    price: edit.price,
    description: edit.description,
    details: edit.details,
    source: edit.source ?? packageEditSource(edit),
    updated_at: new Date().toISOString(),
  };
  packageEditCache = null;
  const first = await supabase.from("package_edits").upsert(row);
  if (!missingSourceColumn(first.error)) return first;
  const { source: _source, ...legacy } = row;
  return supabase.from("package_edits").upsert(legacy);
}
