import {
  businessInstallPromos,
  wifi6InstallPromos,
  wifi7InstallPromos,
} from "@/lib/content/install-promos";
import type { InstallPromo, InstallPromoLine } from "@/lib/content/types";
import {
  fetchPackageEdits,
  packageEditErrorMessage,
  savePackageEdit,
  type PackageEdit,
} from "@/lib/package-edits";
import type { AdminPromo, AdminPromoGroup } from "@/types";

const groups: Record<
  AdminPromoGroup,
  { line: InstallPromoLine; slug: string; label: string; seed: InstallPromo[] }
> = {
  "wifi-6": {
    line: "wifi6",
    slug: "__promo_wifi6",
    label: "Wi-Fi 6",
    seed: wifi6InstallPromos,
  },
  "wifi-7": {
    line: "wifi7",
    slug: "__promo_wifi7",
    label: "Wi-Fi 7",
    seed: wifi7InstallPromos,
  },
  "doanh-nghiep": {
    line: "business",
    slug: "__promo_business",
    label: "Doanh nghiệp",
    seed: businessInstallPromos,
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
    details: { items },
  });
}

/** Ghi 3 nhóm đang có trên site vào package_edits nếu dòng đó chưa có items. */
export async function ensureStoredPromos(rows: PackageEdit[]) {
  let seeded = false;
  for (const [group, meta] of Object.entries(groups) as [
    AdminPromoGroup,
    (typeof groups)[AdminPromoGroup],
  ][]) {
    const row = rows.find((item) => item.slug === meta.slug);
    if (row?.details?.items?.length) continue;
    const saved = await writeGroup(group, meta.seed);
    if (saved.error) return { error: saved.error, seeded };
    seeded = true;
  }
  return { error: null, seeded };
}

export async function loadAdminPromos() {
  const first = await fetchPackageEdits();
  if (first.error) {
    return {
      items: [] as AdminPromo[],
      error: packageEditErrorMessage(first.error),
    };
  }

  let rows = (first.data ?? []) as PackageEdit[];
  const stored = await ensureStoredPromos(rows);
  if (stored.error) {
    return {
      items: [] as AdminPromo[],
      error: `${packageEditErrorMessage(stored.error)} Nếu chưa ghi được nhóm ưu đãi, mở SQL Editor và chạy supabase/migrations/015_seed_promo_groups.sql.`,
    };
  }
  const seeded = stored.seeded;

  if (seeded) {
    const again = await fetchPackageEdits();
    if (again.error) {
      return {
        items: [] as AdminPromo[],
        error: packageEditErrorMessage(again.error),
      };
    }
    rows = (again.data ?? []) as PackageEdit[];
  }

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
      }))
    );
    if (saved.error) return saved;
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
      }))
    );
    if (saved.error) return saved;
  }

  return { error: null };
}
