import { seedImages, servicePromoImage } from "@/lib/content/promo-images";

/** Demo cover image by category / seed (local public asset). */
export function demoImageUrl(seed: string) {
  const key = seed.toLowerCase();
  if (key.includes("camera") || key.includes("iot")) {
    return seedImages.cameraIndoor;
  }
  if (key.includes("tv") || key.includes("truyen") || key.includes("uu-dai")) {
    return seedImages.tv360;
  }
  if (key.includes("mesh")) return seedImages.meshNodes;
  if (key.includes("wifi7") || key.includes("giga")) {
    return seedImages.wifi7Modem;
  }
  if (
    key.includes("wifi") ||
    key.includes("internet") ||
    key.includes("fiber") ||
    key.includes("netvt")
  ) {
    return seedImages.wifi6Modem;
  }
  if (key.includes("dn") || key.includes("pro") || key.includes("vip")) {
    return seedImages.businessRouter;
  }
  if (key.includes("og") || key.includes("hero") || key.includes("register")) {
    return seedImages.og;
  }
  return servicePromoImage(key);
}

/** Today's date as YYYY-MM-DD (local). */
export function todayDate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Stable demo dates from a seed (slug / id). */
export function demoTimestamps(seed: string, index = 0): {
  createdAt: string;
  updatedAt: string;
} {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  const createDay = (hash % 28) + 1;
  const updateDay = ((hash + index * 3) % 28) + 1;
  const createMonth = (hash % 2) + 1;
  const updateMonth = createMonth === 1 ? 2 + (hash % 2) : 3;
  return {
    createdAt: `2026-${String(createMonth).padStart(2, "0")}-${String(createDay).padStart(2, "0")}`,
    updatedAt: `2026-${String(updateMonth).padStart(2, "0")}-${String(updateDay).padStart(2, "0")}`,
  };
}
