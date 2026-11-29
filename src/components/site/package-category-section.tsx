import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/landing/blur-fade";
import { PackageGrid } from "@/components/site/package-grid";
import { Button } from "@/components/ui/button";
import type { ServicePackage } from "@/lib/content";

type PackageCategorySectionProps = {
  id: string;
  title: string;
  description: string;
  href: string;
  cta?: string;
  items: ServicePackage[];
  /** Tổng số gói (nếu > items.length thì hiện nút Xem thêm) */
  totalCount?: number;
  muted?: boolean;
};

export function PackageCategorySection({
  id,
  title,
  description,
  href,
  cta = "Xem thêm",
  items,
  totalCount,
  muted = false,
}: PackageCategorySectionProps) {
  const hasMore =
    typeof totalCount === "number" ? totalCount > items.length : true;

  return (
    <section
      id={id}
      className={muted ? "border-t bg-muted/30 py-16" : "border-t py-16"}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <BlurFade>
          <div className="mb-8">
            <h2 className="text-3xl font-semibold tracking-tight">{title}</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              {description}
            </p>
          </div>
        </BlurFade>
        <PackageGrid items={items} />
        {hasMore ? (
          <div className="mt-8 flex justify-center">
            <Button
              nativeButton={false}
              render={<Link href={href} />}
              variant="outline"
              size="lg"
              className="gap-2"
            >
              {cta}
              <ArrowRight className="size-4" />
            </Button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
