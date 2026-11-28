import Link from "next/link";
import { BlurFade } from "@/components/landing/blur-fade";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { products } from "@/lib/data";

export function ProductHighlights() {
  const highlights = products.filter((p) => p.status === "active").slice(0, 3);

  return (
    <section className="border-t bg-muted/40 py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <BlurFade>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">
                Sản phẩm nổi bật
              </h2>
              <p className="mt-3 text-muted-foreground">
                Gói dịch vụ phổ biến nhất hiện nay.
              </p>
            </div>
            <Button
              nativeButton={false}
              render={<Link href="/san-pham" />}
              variant="outline"
            >
              Tất cả sản phẩm
            </Button>
          </div>
        </BlurFade>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {highlights.map((product, index) => (
            <BlurFade key={product.id} delay={0.1 * (index + 1)}>
              <Card className="h-full">
                <CardHeader>
                  <Badge variant="secondary" className="w-fit">
                    {product.category}
                  </Badge>
                  <CardTitle className="mt-2">{product.name}</CardTitle>
                  <CardDescription>{product.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-lg font-semibold text-[#ee0033]">
                    {product.price}
                  </p>
                </CardContent>
                <CardFooter>
                  <Button
                    nativeButton={false}
                    render={<Link href="/lien-he" />}
                    className="w-full bg-[#ee0033] text-white hover:bg-[#d4002d]"
                  >
                    Đăng ký tư vấn
                  </Button>
                </CardFooter>
              </Card>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
