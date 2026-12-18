import { LegalPageView } from "@/components/site/legal-page";
import { termsOfUsePage } from "@/lib/content/legal-pages";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: termsOfUsePage.title,
  description: termsOfUsePage.description,
  path: termsOfUsePage.href,
});

export default function TermsOfUseRoute() {
  return <LegalPageView page={termsOfUsePage} />;
}
