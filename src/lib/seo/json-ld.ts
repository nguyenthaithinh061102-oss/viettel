import type { Area, Faq, Post, ServicePackage } from "@/lib/content/types";
import { packageDetailPath } from "@/lib/content/package-paths";
import { absoluteUrl, siteConfig } from "@/lib/seo/config";

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${absoluteUrl("/")}/#localbusiness`,
    name: siteConfig.name,
    description: siteConfig.description,
    url: absoluteUrl("/"),
    telephone: siteConfig.phoneE164,
    email: siteConfig.email,
    image: absoluteUrl(siteConfig.ogImagePath),
    areaServed: siteConfig.areasLabel,
    priceRange: "$$",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "07:00",
      closes: "21:00",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phoneE164,
      contactType: "customer service",
      availableLanguage: ["Vietnamese"],
    },
  };
}

export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${absoluteUrl("/")}/#website`,
    name: siteConfig.titleDefault,
    url: absoluteUrl("/"),
    inLanguage: siteConfig.language,
    publisher: { "@id": `${absoluteUrl("/")}/#localbusiness` },
  };
}

export function serviceJsonLd(input: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    serviceType: input.serviceType,
    provider: {
      "@type": "LocalBusiness",
      name: siteConfig.name,
      telephone: siteConfig.phoneE164,
    },
    areaServed: siteConfig.areasLabel,
  };
}

export function productOfferJsonLd(item: ServicePackage) {
  const path = packageDetailPath(item);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: item.name,
    description: item.description,
    url: absoluteUrl(path),
    brand: { "@type": "Brand", name: "Viettel" },
    category: item.category,
    offers: {
      "@type": "Offer",
      url: absoluteUrl(path),
      priceCurrency: "VND",
      price: item.price.replace(/[^\d]/g, "") || undefined,
      availability: "https://schema.org/InStock",
      description: item.price,
    },
  };
}

export function faqPageJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function articleJsonLd(post: Post) {
  const path = `/tin-tuc/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    url: absoluteUrl(path),
    inLanguage: siteConfig.language,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl(siteConfig.ogImagePath),
      },
    },
    mainEntityOfPage: absoluteUrl(path),
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path?: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.path ? { item: absoluteUrl(item.path) } : {}),
    })),
  };
}

export function areaServiceJsonLd(area: Area) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Lắp mạng Viettel tại ${area.name}`,
    description: area.seoDescription,
    url: absoluteUrl(`/khu-vuc/${area.slug}`),
    areaServed: {
      "@type": "AdministrativeArea",
      name: `${area.name}, ${area.district}`,
    },
    provider: {
      "@type": "LocalBusiness",
      name: siteConfig.name,
      telephone: siteConfig.phoneE164,
    },
  };
}
