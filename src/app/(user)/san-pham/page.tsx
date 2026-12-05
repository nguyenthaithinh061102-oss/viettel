import { Suspense } from "react";
import { ProductCatalog } from "@/components/site/product-catalog";
import { PageHero } from "@/components/site/page-hero";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Sản phẩm",
  description: "Sản phẩm đang bán.",
  path: "/san-pham",
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        title="Sản phẩm"
        description="Các sản phẩm đang được đăng bán."
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Sản phẩm" },
        ]}
      />
      <section className="py-14">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <Suspense fallback={null}>
            <ProductCatalog />
          </Suspense>
        </div>
      </section>
    </>
  );
}
