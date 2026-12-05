export function isAdminPath(path: string) {
  return path === "/admin" || path.startsWith("/admin/");
}

/** Keep post-login redirects on this site. Reject protocol-relative URLs. */
export function safeNextPath(value: string | null, fallback = "/") {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) {
    return fallback;
  }

  if (value.includes("\\") || value.includes("://")) {
    return fallback;
  }

  if (value === "/dashboard" || value.startsWith("/dashboard/") || value.startsWith("/dashboard?")) {
    return fallback;
  }

  return value;
}
