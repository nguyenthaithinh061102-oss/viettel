import { LegalPageView } from "@/components/site/legal-page";
import { aboutPage } from "@/lib/content/legal-pages";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: aboutPage.title,
  description: aboutPage.description,
  path: aboutPage.href,
});

export default function AboutRoute() {
  return <LegalPageView page={aboutPage} />;
}
