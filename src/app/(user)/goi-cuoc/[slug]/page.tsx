import { permanentRedirect } from "next/navigation";
import { getPackageBySlug, packages } from "@/lib/content";
import { packageDetailPath } from "@/lib/content/package-paths";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return packages.map((item) => ({ slug: item.slug }));
}

/** Legacy /goi-cuoc/:slug → /internet|truyen-hinh|camera/:slug */
export default async function LegacyPackageRedirect({ params }: PageProps) {
  const { slug } = await params;
  const item = getPackageBySlug(slug);
  permanentRedirect(item ? packageDetailPath(item) : "/internet");
}
