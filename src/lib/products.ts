import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export type ProductStatus = "draft" | "active" | "archived";

export type ProductRow = {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
  status: ProductStatus;
  created_at: string | null;
};

export type ProductInput = {
  name: string;
  description: string;
  price: string;
  category: string;
  status: ProductStatus;
};

const productColumns =
  "id, name, description, price, category, status, created_at";

export function productErrorMessage(error: { code?: string; message: string }) {
  if (error.code === "42501" || error.code === "PGRST301") {
    return "Chưa có quyền sửa sản phẩm. Mở SQL Editor và chạy file supabase/migrations/003_products.sql.";
  }

  if (
    error.code === "PGRST205" ||
    error.code === "42P01" ||
    error.code === "42703"
  ) {
    return "Bảng products chưa đúng. Mở SQL Editor và chạy file supabase/migrations/003_products.sql.";
  }

  return error.message;
}

export async function fetchProducts() {
  const supabase = createSupabaseBrowserClient();
  return supabase
    .from("products")
    .select(productColumns)
    .order("created_at", { ascending: false });
}

export async function fetchPublishedProducts() {
  const supabase = createSupabaseBrowserClient();
  return supabase
    .from("products")
    .select(productColumns)
    .eq("status", "active")
    .order("created_at", { ascending: false });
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
