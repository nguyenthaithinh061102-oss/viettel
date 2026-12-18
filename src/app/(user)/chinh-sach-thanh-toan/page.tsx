import { LegalPageView } from "@/components/site/legal-page";
import { paymentPolicyPage } from "@/lib/content/legal-pages";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: paymentPolicyPage.title,
  description: paymentPolicyPage.description,
  path: paymentPolicyPage.href,
});

export default function PaymentPolicyRoute() {
  return <LegalPageView page={paymentPolicyPage} />;
}
