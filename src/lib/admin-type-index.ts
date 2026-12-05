import { adminTypes } from "@/lib/data";
import {
  contactMessageErrorMessage,
  fetchContactMessages,
  type ContactMessage,
} from "@/lib/contact-messages";
import {
  fetchPackageEdits,
  packageEditErrorMessage,
  packageFromStoredEdit,
  type PackageEdit,
} from "@/lib/package-edits";
import { fetchProducts, productErrorMessage, type ProductRow } from "@/lib/products";
import { fetchProfiles, profileErrorMessage, type ProfileRow } from "@/lib/profiles";
import { fetchAllPosts, sitePostErrorMessage, type SitePost } from "@/lib/site-posts";
import type { AdminType, AdminTypeDomain } from "@/types";

const promoGroupBySlug: Record<string, string> = {
  __promo_wifi6: "wifi-6",
  __promo_wifi7: "wifi-7",
  __promo_business: "doanh-nghiep",
  __promo_tv: "truyen-hinh",
  __promo_camera: "camera",
  __promo_smoke: "cam-bien-khoi",
};

const sourceHref: Record<AdminTypeDomain, string> = {
  "product-category": "/admin/products",
  "product-status": "/admin/products",
  "package-category": "/admin/packages",
  "post-category": "/admin/posts",
  "promo-group": "/admin/promos",
  "lead-status": "/admin/leads",
  "user-role": "/admin/users",
  "user-status": "/admin/users",
};

type Bucket = {
  domain: AdminTypeDomain;
  value: string;
  created: string[];
  updated: string[];
};

function knownLabel(domain: AdminTypeDomain, value: string) {
  return (
    adminTypes.find((item) => item.domain === domain && item.value === value)
      ?.label ?? value
  );
}

function add(
  buckets: Map<string, Bucket>,
  domain: AdminTypeDomain,
  value: string,
  created?: string | null,
  updated?: string | null
) {
  const next = value.trim();
  if (!next) return;
  const key = `${domain}:${next}`;
  const bucket = buckets.get(key) ?? {
    domain,
    value: next,
    created: [],
    updated: [],
  };
  if (created) bucket.created.push(created);
  if (updated) bucket.updated.push(updated);
  buckets.set(key, bucket);
}

function day(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value.slice(0, 10);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const dateNumber = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${dateNumber}`;
}

function span(values: string[], pick: "min" | "max") {
  const times = values
    .map((value) => new Date(value).getTime())
    .filter((value) => !Number.isNaN(value));
  if (times.length === 0) return "-";
  const chosen = pick === "min" ? Math.min(...times) : Math.max(...times);
  return day(new Date(chosen).toISOString());
}

function productStatus(status: ProductRow["status"]) {
  if (status === "draft") return "nhap";
  if (status === "archived") return "luu-tru";
  return "dang-ban";
}

export function adminTypeSourceHref(domain: AdminTypeDomain) {
  return sourceHref[domain];
}

export async function loadExtractedAdminTypes() {
  const [products, edits, posts, leads, profiles] = await Promise.all([
    fetchProducts(),
    fetchPackageEdits(),
    fetchAllPosts(),
    fetchContactMessages(),
    fetchProfiles(),
  ]);

  const buckets = new Map<string, Bucket>();
  const errors: string[] = [];

  if (products.error) errors.push(productErrorMessage(products.error));
  else {
    for (const row of (products.data ?? []) as ProductRow[]) {
      add(
        buckets,
        "product-category",
        row.category,
        row.created_at,
        row.created_at
      );
      add(
        buckets,
        "product-status",
        productStatus(row.status),
        row.created_at,
        row.created_at
      );
    }
  }

  if (edits.error) errors.push(packageEditErrorMessage(edits.error));
  else {
    const rows = (edits.data ?? []) as PackageEdit[];
    for (const row of rows) {
      const stored = packageFromStoredEdit(row);
      if (stored) {
        add(
          buckets,
          "package-category",
          stored.category,
          row.updated_at,
          row.updated_at
        );
      }
      const group = promoGroupBySlug[row.slug];
      if (group && row.details?.items?.length) {
        add(buckets, "promo-group", group, row.updated_at, row.updated_at);
      }
    }
  }

  if (posts.error) errors.push(sitePostErrorMessage(posts.error));
  else {
    for (const row of (posts.data ?? []) as SitePost[]) {
      add(
        buckets,
        "post-category",
        row.category,
        row.created_at,
        row.updated_at ?? row.created_at
      );
    }
  }

  if (leads.error) errors.push(contactMessageErrorMessage(leads.error));
  else {
    for (const row of (leads.data ?? []) as ContactMessage[]) {
      if (row.status !== "new") continue;
      add(buckets, "lead-status", "moi", row.created_at, row.created_at);
    }
  }

  if (profiles.error) errors.push(profileErrorMessage(profiles.error));
  else {
    const rows = (profiles.data ?? []) as ProfileRow[];
    for (const row of rows) {
      add(
        buckets,
        "user-role",
        row.role === "admin"
          ? "quan-tri-vien"
          : row.role === "admin_view"
            ? "quan-tri-xem"
            : "nguoi-xem",
        row.created_at,
        row.last_sign_in_at ?? row.created_at
      );
      add(
        buckets,
        "user-status",
        "hoat-dong",
        row.created_at,
        row.last_sign_in_at ?? row.created_at
      );
    }
  }

  const items: AdminType[] = [...buckets.values()].map((bucket) => ({
    id: `${bucket.domain}:${bucket.value}`,
    domain: bucket.domain,
    value: bucket.value,
    label:
      bucket.domain === "lead-status"
        ? "Khách đăng ký"
        : knownLabel(bucket.domain, bucket.value),
    active: true,
    createdAt: span(bucket.created, "min"),
    updatedAt: span(bucket.updated, "max"),
  }));

  items.sort((a, b) => {
    const domain = a.domain.localeCompare(b.domain);
    if (domain !== 0) return domain;
    return a.label.localeCompare(b.label, "vi");
  });

  return {
    items,
    error: errors.length > 0 ? errors[0] : null,
  };
}
