import { FeatureGrid } from "@/components/landing/feature-grid";
import { Hero } from "@/components/landing/hero";
import { ProductHighlights } from "@/components/landing/product-highlights";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeatureGrid />
      <ProductHighlights />
    </>
  );
}
