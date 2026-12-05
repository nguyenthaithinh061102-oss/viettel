import { contactInfo } from "@/lib/content/contact";
import {
  fetchPackageEdits,
  savePackageEdit,
  type PackageEdit,
  type PackageEditDetails,
} from "@/lib/package-edits";
import { isValidEmail, isValidPhone } from "@/lib/auth/errors";

export const siteSettingsSlug = "__site_settings";

export type SiteSettings = {
  siteName: string;
  tagline: string;
  logoUrl: string;
  phone: string;
  zalo: string;
  email: string;
  address: string;
};

export const defaultSiteSettings: SiteSettings = {
  siteName: "Viettel",
  tagline: "Kết nối thông minh cho mọi khoảnh khắc",
  logoUrl: "",
  phone: contactInfo.phone,
  zalo: contactInfo.zalo,
  email: contactInfo.email,
  address: "TP. Hồ Chí Minh",
};

export function publicEmail(email: string) {
  const value = email.trim();
  if (!value || /demo|example\.com|test@/i.test(value)) return "";
  return value;
}

type SettingsDetails = PackageEditDetails & {
  site_name?: string;
  tagline?: string;
  logo_url?: string;
  phone?: string;
  zalo?: string;
  email?: string;
  address?: string;
};

export function settingsFromEdit(edit: PackageEdit | null | undefined): SiteSettings {
  if (!edit) return defaultSiteSettings;
  const details = (edit.details ?? {}) as SettingsDetails;
  return {
    siteName: details.site_name?.trim() || defaultSiteSettings.siteName,
    tagline: details.tagline?.trim() || edit.description || defaultSiteSettings.tagline,
    logoUrl: details.logo_url?.trim() || "",
    phone: details.phone?.trim() || defaultSiteSettings.phone,
    zalo: details.zalo?.trim() || defaultSiteSettings.zalo,
    email: publicEmail(details.email ?? ""),
    address: details.address?.trim() || defaultSiteSettings.address,
  };
}

export function settingsError(values: SiteSettings) {
  if (!values.siteName.trim()) return "Nhập tên website.";
  if (!isValidPhone(values.phone)) {
    return "Số điện thoại chưa đúng. Ví dụ: 0979 243 365.";
  }
  if (values.zalo.trim() && !isValidPhone(values.zalo)) {
    return "Số Zalo chưa đúng. Ví dụ: 0979 243 365.";
  }
  if (values.email.trim() && !isValidEmail(values.email)) {
    return "Email chưa đúng.";
  }
  return null;
}

export async function loadSiteSettings() {
  const { data, error } = await fetchPackageEdits();
  if (error) return { settings: defaultSiteSettings, error };
  const row = ((data ?? []) as PackageEdit[]).find(
    (item) => item.slug === siteSettingsSlug
  );
  return { settings: settingsFromEdit(row), error: null };
}

export async function saveSiteSettings(values: SiteSettings) {
  const invalid = settingsError(values);
  if (invalid) return { error: { message: invalid } };

  const details: SettingsDetails = {
    site_name: values.siteName.trim(),
    tagline: values.tagline.trim(),
    logo_url: values.logoUrl.trim(),
    phone: values.phone.trim(),
    zalo: values.zalo.trim(),
    email: publicEmail(values.email),
    address: values.address.trim(),
  };

  return savePackageEdit({
    slug: siteSettingsSlug,
    display_name: details.site_name || defaultSiteSettings.siteName,
    price: "",
    description: details.tagline || "",
    source: "goi-cuoc",
    details,
  });
}
