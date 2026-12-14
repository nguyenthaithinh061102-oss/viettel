import dynamic from "next/dynamic";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SkipToContent } from "@/components/layout/skip-to-content";
import { PackageEditsProvider } from "@/components/site/package-edits-provider";

const FloatingContact = dynamic(
  () =>
    import("@/components/site/floating-contact").then((mod) => ({
      default: mod.FloatingContact,
    })),
  { loading: () => null }
);

const StickyContactBar = dynamic(
  () =>
    import("@/components/site/sticky-contact-bar").then((mod) => ({
      default: mod.StickyContactBar,
    })),
  { loading: () => null }
);

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PackageEditsProvider>
      <SkipToContent />
      <SiteHeader />
      <main id="main-content" className="flex-1" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
      <FloatingContact />
      <StickyContactBar />
    </PackageEditsProvider>
  );
}
