import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/lib/seo/config";

type BuildMetadataInput = {
  title: string;
  description: string;
  path: string;
  /** Skip site title template (rare) */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  imagePath?: string;
  noIndex?: boolean;
  publishedTime?: string;
};

export function buildMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
  imagePath = siteConfig.ogImagePath,
  noIndex = false,
  publishedTime,
}: BuildMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(imagePath);
  const fullTitle = absoluteTitle
    ? title
    : title.includes("|")
      ? title
      : undefined;

  return {
    title: fullTitle ?? title,
    description,
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: fullTitle ?? `${title} | ${siteConfig.name}`,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      ...(publishedTime ? { publishedTime } : {}),
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle ?? `${title} | Viettel`,
      description,
      images: [imageUrl],
      // TODO: thêm @twitterhandle nếu có
    },
  };
}
