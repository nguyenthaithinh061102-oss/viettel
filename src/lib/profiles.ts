import type { User } from "@supabase/supabase-js";
import { plainDataError } from "@/lib/plain-error";

async function getClient() {
  const { createSupabaseBrowserClient } = await import("@/lib/supabase/client");
  return createSupabaseBrowserClient();
}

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

export const profileSessionMessage =
  "Phiên đăng nhập đã hết. Hãy đăng nhập lại.";

const profileSessionError = {
  code: "SESSION",
  message: profileSessionMessage,
};

export function isProfileSessionError(error: { code?: string; message?: string } | null) {
  if (!error) return false;
  return (
    error.code === "SESSION" ||
    error.code === "42501" ||
    error.code === "PGRST301"
  );
}

async function profileClient() {
  const supabase = await getClient();
  const { data, error } = await supabase.auth.getSession();
  if (error || !data.session) {
    return { supabase, error: profileSessionError };
  }
  return { supabase, error: null };
}

export async function redirectToLoginForProfileSession() {
  if (typeof window === "undefined") return;
  const next = encodeURIComponent(
    window.location.pathname + window.location.search
  );
  const supabase = await getClient();
  await supabase.auth.signOut();
  window.location.replace(`/login?next=${next}`);
}

export function profileErrorMessage(error: { code?: string; message: string }) {
  if (isProfileSessionError(error)) {
    return profileSessionMessage;
  }

  if (
    error.code === "PGRST205" ||
    error.code === "42P01" ||
    error.code === "42703"
  ) {
    return "Danh sách người dùng chưa sẵn sàng. Hãy báo người phụ trách website.";
  }

  if (error.code === "PGRST202" || error.message.includes("set_user_role")) {
    return "Chưa đổi được vai trò. Hãy báo người phụ trách website.";
  }

  if (error.message.includes("not admin")) {
    return "Chỉ quản trị viên mới cấp được quyền.";
  }

  if (error.message.includes("cannot change own role")) {
    return "Không đổi vai trò của chính mình tại đây.";
  }

  if (error.message.includes("last admin")) {
    return "Phải còn ít nhất một quản trị viên.";
  }

  return plainDataError(error, "người dùng");
}

export async function fetchOwnRole(userId: string) {
  const ready = await profileClient();
  if (ready.error) return { data: null, error: ready.error };
  const result = await ready.supabase
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .maybeSingle();
  if (isProfileSessionError(result.error)) {
    return { data: null, error: profileSessionError };
  }
  return result;
}

export async function setProfileRole(
  userId: string,
  role: "admin" | "admin_view" | "user"
) {
  const ready = await profileClient();
  if (ready.error) return { data: null, error: ready.error };
  const result = await ready.supabase.rpc("set_user_role", {
    target: userId,
    next_role: role,
  });
  if (isProfileSessionError(result.error)) {
    return { data: null, error: profileSessionError };
  }
  return result;
}

export async function fetchProfiles() {
  const ready = await profileClient();
  if (ready.error) return { data: null, error: ready.error };
  const result = await ready.supabase
    .from("profiles")
    .select(profileColumns)
    .order("created_at", { ascending: false });
  if (isProfileSessionError(result.error)) {
    return { data: null, error: profileSessionError };
  }
  return result;
}

export async function fetchProfileCount() {
  const ready = await profileClient();
  if (ready.error) return { data: null, count: null, error: ready.error };
  const result = await ready.supabase
    .from("profiles")
    .select("id", { count: "exact", head: true });
  if (isProfileSessionError(result.error)) {
    return { data: null, count: null, error: profileSessionError };
  }
  return result;
}

export async function ensureOwnProfile(user: User) {
  const ready = await profileClient();
  if (ready.error) return;
  const supabase = ready.supabase;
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
  const ready = await profileClient();
  if (ready.error) return;
  const supabase = ready.supabase;
  await supabase
    .from("profiles")
    .update({ last_sign_in_at: new Date().toISOString() })
    .eq("id", userId);
}
