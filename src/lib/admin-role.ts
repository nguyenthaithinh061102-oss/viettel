export type DbProfileRole = "admin" | "admin_view" | "user";

export function canViewAdmin(role: string | null | undefined) {
  return role === "admin" || role === "admin_view";
}

export function canEditAdmin(role: string | null | undefined) {
  return role === "admin";
}

export function toUiRole(role: string | null | undefined) {
  if (role === "admin") return "quan-tri-vien" as const;
  if (role === "admin_view") return "quan-tri-xem" as const;
  return "nguoi-xem" as const;
}

export function toDbRole(role: string): DbProfileRole {
  if (role === "quan-tri-vien") return "admin";
  if (role === "quan-tri-xem") return "admin_view";
  return "user";
}
