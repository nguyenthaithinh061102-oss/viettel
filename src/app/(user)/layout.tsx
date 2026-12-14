import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SkipToContent } from "@/components/layout/skip-to-content";
import { FloatingContact } from "@/components/site/floating-contact";
import { PackageEditsProvider } from "@/components/site/package-edits-provider";
import { StickyContactBar } from "@/components/site/sticky-contact-bar";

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
