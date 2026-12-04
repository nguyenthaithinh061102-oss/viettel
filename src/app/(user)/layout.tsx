import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { FloatingContact } from "@/components/site/floating-contact";
import { PackageEditsProvider } from "@/components/site/package-edits-provider";
import { StickyContactBar } from "@/components/site/sticky-contact-bar";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <PackageEditsProvider>
        <SiteHeader />
        <main className="flex-1 pb-16 md:pb-0">{children}</main>
        <SiteFooter />
        <FloatingContact />
        <StickyContactBar />
      </PackageEditsProvider>
    </>
  );
}
