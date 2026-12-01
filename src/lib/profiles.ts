import type { User } from "@supabase/supabase-js";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export type ProfileRow = {
  id: string;
  name: string | null;
  email: string | null;
  role: string | null;
  created_at: string | null;
  last_sign_in_at: string | null;
};

const profileColumns =
  "id, name, email, role, created_at, last_sign_in_at";

export function profileErrorMessage(error: { code?: string; message: string }) {
  if (error.code === "42501" || error.code === "PGRST301") {
    return "Chưa có quyền đọc hồ sơ. Mở SQL Editor và chạy file supabase/migrations/002_admin_access.sql.";
  }

  if (
    error.code === "PGRST205" ||
    error.code === "42P01" ||
    error.code === "42703"
  ) {
    return "Bảng profiles chưa đúng cột. Mở SQL Editor và chạy file supabase/migrations/002_admin_access.sql.";
  }

  return error.message;
}

export async function fetchOwnRole(userId: string) {
  const supabase = createSupabaseBrowserClient();
  return supabase
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .maybeSingle();
}

export async function fetchProfiles() {
  const supabase = createSupabaseBrowserClient();
  return supabase
    .from("profiles")
    .select(profileColumns)
    .order("created_at", { ascending: false });
}

export async function fetchProfileCount() {
  const supabase = createSupabaseBrowserClient();
  return supabase
    .from("profiles")
    .select("id", { count: "exact", head: true });
}

export async function ensureOwnProfile(user: User) {
  const supabase = createSupabaseBrowserClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();

  if (error || data) return;

  const metaName = user.user_metadata?.name;
  const name =
    typeof metaName === "string" && metaName.trim()
      ? metaName.trim()
      : (user.email?.split("@")[0] ?? "");

  await supabase.from("profiles").insert({
    id: user.id,
    name,
    email: user.email ?? "",
    role: "user",
  });
}

export async function touchLastSignIn(userId: string) {
  const supabase = createSupabaseBrowserClient();
  await supabase
    .from("profiles")
    .update({ last_sign_in_at: new Date().toISOString() })
    .eq("id", userId);
}
