import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PackageForm } from "@/components/admin/package-form";
import {
  getPackageBySlug,
  getPackageDisplayName,
  packages,
} from "@/lib/content";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return packages.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getPackageBySlug(slug);
  return {
    title: item ? `Sửa: ${getPackageDisplayName(item)}` : "Sửa gói cước",
  };
}

export default async function AdminEditPackagePage({ params }: PageProps) {
  const { slug } = await params;
  const item = getPackageBySlug(slug);
  if (!item) notFound();
  return <PackageForm item={item} />;
}
