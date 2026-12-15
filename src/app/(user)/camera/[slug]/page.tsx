import type { Metadata } from "next";
import { PackageDetailPageView } from "@/components/site/package-detail-page";
import { getPackageBySlug, packages } from "@/lib/content";
import { packageDetailPath } from "@/lib/content/package-paths";
import { buildMetadata } from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return packages
    .filter((item) => item.category === "camera")
    .map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getPackageBySlug(slug);
  if (!item || item.category !== "camera") {
    return { title: "Gói camera" };
  }
  return buildMetadata({
    title: `${item.name} - ${item.price}`,
    description: `${item.description} Giá ${item.price}. ${item.installFee}.`,
    path: packageDetailPath(item),
  });
}

export default async function CameraPackagePage({ params }: PageProps) {
  const { slug } = await params;
  return <PackageDetailPageView slug={slug} expectedCategory="camera" />;
}
