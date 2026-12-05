import type { InstallPromo, InstallPromoLine } from "@/lib/content/types";
import {
  fetchPackageEdits,
  packageEditErrorMessage,
  packageEditSource,
  savePackageEdit,
  type PackageEdit,
} from "@/lib/package-edits";
import type { AdminPromo, AdminPromoGroup } from "@/types";

const groups: Record<
  AdminPromoGroup,
  { line: InstallPromoLine; slug: string; label: string }
> = {
  "wifi-6": { line: "wifi6", slug: "__promo_wifi6", label: "Wi-Fi 6" },
  "wifi-7": { line: "wifi7", slug: "__promo_wifi7", label: "Wi-Fi 7" },
  "doanh-nghiep": {
    line: "business",
    slug: "__promo_business",
    label: "Doanh nghiệp",
  },
  "truyen-hinh": {
    line: "tv",
    slug: "__promo_tv",
    label: "Truyền hình",
  },
  camera: {
    line: "camera",
    slug: "__promo_camera",
    label: "Camera",
  },
  "cam-bien-khoi": {
    line: "smoke",
    slug: "__promo_smoke",
    label: "Cảm biến khói",
  },
};

function groupOf(value: AdminPromoGroup) {
  return groups[value];
}

function toAdminPromo(
  item: InstallPromo,
  group: AdminPromoGroup,
  updatedAt: string
): AdminPromo {
  return {
    id: item.id,
    title: item.title,
    description: item.description,
    group,
    imageUrl: item.imageUrl ?? "",
    content: item.content ?? "",
    createdAt: updatedAt,
    updatedAt,
  };
}

async function writeGroup(group: AdminPromoGroup, items: InstallPromo[]) {
  const meta = groupOf(group);
  return savePackageEdit({
    slug: meta.slug,
    display_name: meta.label,
    price: "",
    description: "",
    source: "uu-dai",
    details: { items },
  });
}

export async function loadAdminPromos() {
  const first = await fetchPackageEdits();
  if (first.error) {
    return {
      items: [] as AdminPromo[],
      error: packageEditErrorMessage(first.error),
    };
  }

  const rows = ((first.data ?? []) as PackageEdit[]).filter(
    (row) => packageEditSource(row) === "uu-dai"
  );
  const items: AdminPromo[] = [];
  for (const [group, meta] of Object.entries(groups) as [
    AdminPromoGroup,
    (typeof groups)[AdminPromoGroup],
  ][]) {
    const row = rows.find((item) => item.slug === meta.slug);
    const updatedAt = row?.updated_at
      ? new Date(row.updated_at).toLocaleString("vi-VN")
      : "—";
    for (const item of row?.details?.items ?? []) {
      items.push(toAdminPromo(item, group, updatedAt));
    }
  }

  return { items, error: null };
}

export async function saveAdminPromo(item: AdminPromo, previousGroup?: AdminPromoGroup) {
  const loaded = await loadAdminPromos();
  if (loaded.error) return { error: { message: loaded.error } };

  const groupsToWrite = new Set<AdminPromoGroup>([item.group]);
  if (previousGroup && previousGroup !== item.group) {
    groupsToWrite.add(previousGroup);
  }

  for (const group of groupsToWrite) {
    const current = loaded.items.filter((row) => row.group === group && row.id !== item.id);
    if (group === item.group) current.push(item);
    const saved = await writeGroup(
      group,
      current.map((row) => ({
        id: row.id,
        title: row.title,
        description: row.description,
        imageUrl: row.imageUrl,
        content: row.content ?? "",
      }))
    );
    if (saved.error) {
      return { error: { message: packageEditErrorMessage(saved.error) } };
    }
  }

  return { error: null };
}

export async function deleteAdminPromos(items: AdminPromo[]) {
  const loaded = await loadAdminPromos();
  if (loaded.error) return { error: { message: loaded.error } };
  const remove = new Set(items.map((item) => `${item.group}:${item.id}`));
  const groupsToWrite = new Set(items.map((item) => item.group));

  for (const group of groupsToWrite) {
    const current = loaded.items.filter(
      (row) => row.group === group && !remove.has(`${row.group}:${row.id}`)
    );
    const saved = await writeGroup(
      group,
      current.map((row) => ({
        id: row.id,
        title: row.title,
        description: row.description,
        imageUrl: row.imageUrl,
        content: row.content ?? "",
      }))
    );
    if (saved.error) {
      return { error: { message: packageEditErrorMessage(saved.error) } };
    }
  }

  return { error: null };
}
