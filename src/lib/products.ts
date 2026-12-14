import type { ServicePackage } from "@/lib/content/types";
import { formatPublicPrice, isAcceptablePrice, priceErrorText } from "@/lib/money";
import { plainDataError } from "@/lib/plain-error";

async function getClient() {
  const { createSupabaseBrowserClient } = await import("@/lib/supabase/client");
  return createSupabaseBrowserClient();
}

export type ProductStatus = "draft" | "active" | "archived";

export type ProductRow = {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
  status: ProductStatus;
  image_url: string;
  created_at: string | null;
};

export type ProductInput = {
  name: string;
  description: string;
  price: string;
  category: string;
  status: ProductStatus;
  image_url?: string;
};

const productColumns =
  "id, name, description, price, category, status, image_url, created_at";
const productColumnsWithoutImage =
  "id, name, description, price, category, status, created_at";

function missingExtraColumn(error: { code?: string; message?: string } | null) {
  if (!error) return false;
  const message = error.message ?? "";
  return (
    error.code === "42703" ||
    error.code === "PGRST204" ||
    message.includes("image_url")
  );
}

export function productErrorMessage(error: { code?: string; message: string }) {
  const message = error.message ?? "";

  if (error.code === "PGRST204" || message.includes("image_url")) {
    return "Chưa lưu được ảnh sản phẩm. Hãy báo người phụ trách website.";
  }

  if (error.code === "42501" || error.code === "PGRST301") {
    return "Bạn chưa được phép sửa sản phẩm.";
  }

  if (
    error.code === "PGRST205" ||
    error.code === "42P01" ||
    error.code === "42703"
  ) {
    return "Danh sách sản phẩm chưa sẵn sàng. Hãy báo người phụ trách website.";
  }

  return plainDataError(error, "sản phẩm");
}

async function selectProducts(status?: ProductStatus) {
  const supabase = await getClient();
  let query = supabase
    .from("products")
    .select(productColumns)
    .order("created_at", { ascending: false });
  if (status) query = query.eq("status", status);
  const first = await query;
  if (!missingExtraColumn(first.error)) return first;

  let fallback = supabase
    .from("products")
    .select(productColumnsWithoutImage)
    .order("created_at", { ascending: false });
  if (status) fallback = fallback.eq("status", status);
  const second = await fallback;
  return {
    ...second,
    data: (second.data ?? []).map((row) => ({ ...row, image_url: "" })),
  };
}

export async function fetchProducts() {
  return selectProducts();
}

export async function fetchPublishedProducts() {
  return selectProducts("active");
}

const categoryLabels: Record<string, string> = {
  "Tech Accessories": "Phụ kiện",
  Accessories: "Phụ kiện",
};

export function productCategoryLabel(value: string) {
  const text = value.trim();
  return categoryLabels[text] || text || "Chưa có danh mục";
}

export function productAsPackage(row: ProductRow): ServicePackage {
  const description = row.description.trim();
  const lines = description
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);

  return {
    slug: row.id,
    category: "camera",
    name: row.name,
    displayName: row.name,
    price: formatPublicPrice(row.price),
    headline: productCategoryLabel(row.category),
    installFee: "",
    description,
    features: lines.slice(0, 4),
    conditions: [],
    imageUrl: row.image_url || undefined,
  };
}

function rejectBadPrice(price: string) {
  if (isAcceptablePrice(price)) return null;
  return { data: null, error: { message: priceErrorText } };
}

export async function createProduct(input: ProductInput) {
  const rejected = rejectBadPrice(input.price);
  if (rejected) return rejected;
  const supabase = await getClient();
  return supabase.from("products").insert(input).select(productColumns).single();
}

export async function updateProduct(id: string, input: ProductInput) {
  const rejected = rejectBadPrice(input.price);
  if (rejected) return rejected;
  const supabase = await getClient();
  return supabase
    .from("products")
    .update(input)
    .eq("id", id)
    .select(productColumns)
    .single();
}

export async function deleteProduct(id: string) {
  const supabase = await getClient();
  return supabase.from("products").delete().eq("id", id);
}
