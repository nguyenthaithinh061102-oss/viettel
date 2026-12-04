export function isAdminPath(path: string) {
  return path === "/admin" || path.startsWith("/admin/");
}

/** Keep post-login redirects on this site. Reject protocol-relative URLs. */
export function safeNextPath(value: string | null, fallback = "/dashboard") {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) {
    return fallback;
  }

  if (value.includes("\\") || value.includes("://")) {
    return fallback;
  }

  return value;
}
