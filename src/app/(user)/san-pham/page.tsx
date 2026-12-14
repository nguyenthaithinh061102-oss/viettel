import dynamic from "next/dynamic";
import { Suspense } from "react";
import { SimplePageHero } from "@/components/site/simple-page-hero";
import { buildMetadata } from "@/lib/seo";

const ProductCatalog = dynamic(
  () =>
    import("@/components/site/product-catalog").then((mod) => ({
      default: mod.ProductCatalog,
    })),
  { loading: () => <div className="min-h-[16rem]" aria-hidden /> }
);

export const metadata = buildMetadata({
  title: "Sản phẩm",
  description: "Sản phẩm đang bán.",
  path: "/san-pham",
});

export default function ProductsPage() {
  return (
    <>
      <SimplePageHero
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
