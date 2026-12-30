"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { contactInfo } from "@/lib/content/contact";
import {
  getPostImageUrl,
  isUploadedPackageImage,
} from "@/lib/content/promo-images";
import type {
  ContactInfo,
  InstallPromo,
  InstallPromoLine,
  PackageCategory,
  Post,
  ServicePackage,
} from "@/lib/content/types";
import {
  customPackageFromEdit,
  packageEditSource,
  packageFromStoredEdit,
  type PackageEdit,
} from "@/lib/package-edits";
import { settingsFromEdit, siteSettingsSlug } from "@/lib/site-settings";
import { productAsPackage, type ProductRow } from "@/lib/products";
import { sitePostAsCard } from "@/lib/site-posts";

const PackageEditsContext = createContext<{
  edits: Record<string, PackageEdit>;
  ready: boolean;
  posts: Post[] | null;
  postsReady: boolean;
  products: ServicePackage[] | null;
}>({ edits: {}, ready: false, posts: null, postsReady: false, products: null });

function asPublicPackage(row: PackageEdit): ServicePackage | null {
  const item = packageFromStoredEdit(row);
  if (!item) return null;
  if (item.category !== "internet") item.internetPricing = undefined;
  if (!isUploadedPackageImage(item.imageUrl)) item.imageUrl = undefined;
  return item;
}

function storedPackages(edits: Record<string, PackageEdit>) {
  return Object.values(edits)
    .filter(
      (row) =>
        packageEditSource(row) === "goi-cuoc" && !row.slug.startsWith("__")
    )
    .map(asPublicPackage)
    .filter((item): item is ServicePackage => Boolean(item));
}

export function publicPackagesFromEdits(
  edits: Record<string, PackageEdit>,
  category: PackageCategory
) {
  const items = storedPackages(edits);
  if (category === "internet") {
    return items.filter((item) => item.category === "internet");
  }
  return items.filter((item) => item.category === category);
}

export function PackageEditsProvider({ children }: { children: ReactNode }) {
  const [edits, setEdits] = useState<Record<string, PackageEdit>>({});
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [products, setProducts] = useState<ServicePackage[] | null>(null);
  const [ready, setReady] = useState(false);
  const [postsReady, setPostsReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    let started = false;

    const start = () => {
      if (!mounted || started) return;
      started = true;

      void Promise.all([
        import("@/lib/package-edits"),
        import("@/lib/products"),
        import("@/lib/site-posts"),
      ]).then(
        ([
          { fetchPackageEdits },
          { fetchPublishedProducts },
          { fetchPublishedPosts },
        ]) => {
          if (!mounted) return;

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

          fetchPublishedProducts().then(({ data, error }) => {
            if (!mounted || error) return;
            setProducts(((data ?? []) as ProductRow[]).map(productAsPackage));
          });

          fetchPublishedPosts().then(({ data, error }) => {
            if (!mounted) return;
            setPostsReady(true);
            if (error || !data?.length) return;
            setPosts(
              data.map((row) => {
                const post = sitePostAsCard(row);
                if (!post.imageUrl) post.imageUrl = getPostImageUrl(post.slug);
                return post;
              })
            );
          });
        }
      );
    };

    // News pages are made of these posts, so they cannot wait for the delay below.
    if (window.location.pathname.startsWith("/tin-tuc")) start();

    // Prefer waiting for real user intent so LCP/TBT stay clear on first paint.
    window.addEventListener("scroll", start, { once: true, passive: true });
    window.addEventListener("pointerdown", start, { once: true });
    window.addEventListener("keydown", start, { once: true });
    const timer = window.setTimeout(start, 4500);

    return () => {
      mounted = false;
      window.removeEventListener("scroll", start);
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <PackageEditsContext.Provider value={{ edits, ready, posts, postsReady, products }}>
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

export function useDbPackages(category: PackageCategory) {
  const { edits, ready } = useContext(PackageEditsContext);
  if (!ready) return null;
  return publicPackagesFromEdits(edits, category);
}

export function usePublicPosts() {
  return useContext(PackageEditsContext).posts;
}

/** True once the posts request has finished, even if it returned nothing. */
export function usePublicPostsReady() {
  return useContext(PackageEditsContext).postsReady;
}

export function usePublicProducts() {
  return useContext(PackageEditsContext).products;
}

export function usePublicContact(): ContactInfo {
  const settings = useSiteSettings();
  return {
    ...contactInfo,
    phone: settings.phone.trim() || contactInfo.phone,
    zalo: settings.zalo.trim() || contactInfo.zalo,
    email: settings.email.trim() || contactInfo.email,
  };
}

const promoEditSlug: Record<InstallPromoLine, string> = {
  wifi6: "__promo_wifi6",
  wifi7: "__promo_wifi7",
  business: "__promo_business",
  tv: "__promo_tv",
  camera: "__promo_camera",
  smoke: "__promo_smoke",
};

export type PublicPromo = InstallPromo & {
  line: InstallPromoLine;
  updatedAt: string;
};

export function useInstallPromos(line: InstallPromoLine) {
  const { edits } = useContext(PackageEditsContext);
  const items = edits[promoEditSlug[line]]?.details?.items;
  if (!items?.length) return null;
  return items as InstallPromo[];
}

export function usePublicPromos(lines?: InstallPromoLine[]) {
  const { edits, ready } = useContext(PackageEditsContext);
  const wanted = lines ?? (Object.keys(promoEditSlug) as InstallPromoLine[]);
  const items: PublicPromo[] = [];
  for (const line of wanted) {
    const row = edits[promoEditSlug[line]];
    const updatedAt = row?.updated_at ?? "";
    for (const item of row?.details?.items ?? []) {
      items.push({ ...(item as InstallPromo), line, updatedAt });
    }
  }
  return { ready, items };
}
