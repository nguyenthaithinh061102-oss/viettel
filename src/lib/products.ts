import { createSupabaseBrowserClient } from "@/lib/supabase/client";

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
    return "Ảnh không bị chặn theo chiều rộng hay chiều cao. Bảng products chưa có cột image_url nên chưa lưu được đường dẫn. Mở SQL Editor và chạy supabase/migrations/016_products_image_url.sql, rồi lưu lại.";
  }

  if (error.code === "42501" || error.code === "PGRST301") {
    return "Chưa có quyền sửa sản phẩm. Mở SQL Editor và chạy file supabase/migrations/003_products.sql.";
  }

  if (
    error.code === "PGRST205" ||
    error.code === "42P01" ||
    error.code === "42703"
  ) {
    return "Bảng products chưa đúng. Mở SQL Editor và chạy file supabase/migrations/003_products.sql, rồi chạy 016_products_image_url.sql.";
  }

  return message;
}

async function selectProducts(status?: ProductStatus) {
  const supabase = createSupabaseBrowserClient();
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

export async function createProduct(input: ProductInput) {
  const supabase = createSupabaseBrowserClient();
  return supabase.from("products").insert(input).select(productColumns).single();
}

export async function updateProduct(id: string, input: ProductInput) {
  const supabase = createSupabaseBrowserClient();
  return supabase
    .from("products")
    .update(input)
    .eq("id", id)
    .select(productColumns)
    .single();
}

export async function deleteProduct(id: string) {
  const supabase = createSupabaseBrowserClient();
  return supabase.from("products").delete().eq("id", id);
}
