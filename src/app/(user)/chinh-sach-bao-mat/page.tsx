import { LegalPageView } from "@/components/site/legal-page";
import { privacyPolicyPage } from "@/lib/content/legal-pages";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: privacyPolicyPage.title,
  description: privacyPolicyPage.description,
  path: privacyPolicyPage.href,
});

export default function PrivacyPolicyRoute() {
  return <LegalPageView page={privacyPolicyPage} />;
}
