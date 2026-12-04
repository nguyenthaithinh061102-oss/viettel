"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type {
  InstallPromo,
  InstallPromoLine,
  PackageCategory,
} from "@/lib/content/types";
import {
  customPackageFromEdit,
  fetchPackageEdits,
  packageFromStoredEdit,
  type PackageEdit,
} from "@/lib/package-edits";
import { settingsFromEdit, siteSettingsSlug } from "@/lib/site-settings";

const PackageEditsContext = createContext<{
  edits: Record<string, PackageEdit>;
  ready: boolean;
}>({ edits: {}, ready: false });

export function PackageEditsProvider({ children }: { children: ReactNode }) {
  const [edits, setEdits] = useState<Record<string, PackageEdit>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    fetchPackageEdits().then(({ data, error }) => {
      if (!mounted) return;
      if (!error && data) {
        const next: Record<string, PackageEdit> = {};
        for (const row of data as PackageEdit[]) {
          next[row.slug] = row;
        }
        setEdits(next);
      }
      setReady(true);
    });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <PackageEditsContext.Provider value={{ edits, ready }}>
      {children}
    </PackageEditsContext.Provider>
  );
}

export function useSiteSettings() {
  const { edits } = useContext(PackageEditsContext);
  return settingsFromEdit(edits[siteSettingsSlug]);
}

export function usePackageEdit(slug: string) {
  const { edits } = useContext(PackageEditsContext);
  return edits[slug] ?? null;
}

export function usePackageEditsReady() {
  return useContext(PackageEditsContext).ready;
}

export function useStoredPackages(category?: PackageCategory) {
  const { edits } = useContext(PackageEditsContext);
  return Object.values(edits)
    .map((row) => packageFromStoredEdit(row))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .filter((item) => !category || item.category === category);
}

export function useCustomPackages(category: PackageCategory) {
  const { edits } = useContext(PackageEditsContext);
  return Object.values(edits)
    .map(customPackageFromEdit)
    .filter((item): item is NonNullable<typeof item> => item?.category === category);
}

export function useInstallPromos(line: InstallPromoLine) {
  const { edits } = useContext(PackageEditsContext);
  const items = edits[`__promo_${line}`]?.details?.items;
  if (!items?.length) return null;
  return items as InstallPromo[];
}
