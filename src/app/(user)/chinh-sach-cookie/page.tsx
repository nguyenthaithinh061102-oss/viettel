import { LegalPageView } from "@/components/site/legal-page";
import { cookiePolicyPage } from "@/lib/content/legal-pages";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: cookiePolicyPage.title,
  description: cookiePolicyPage.description,
  path: cookiePolicyPage.href,
});

export default function CookiePolicyRoute() {
  return <LegalPageView page={cookiePolicyPage} />;
}
