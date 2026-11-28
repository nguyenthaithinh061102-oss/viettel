import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Sản phẩm",
};

export default function ProductsPage() {
  return (
    <div className="bg-background">
      <section className="border-b bg-[#0b1220] py-16 text-white">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <BlurFade>
            <h1 className="text-4xl font-semibold tracking-tight">Sản phẩm</h1>
            <p className="mt-3 max-w-xl text-white/65">
              Danh mục dịch vụ demo — dữ liệu tĩnh phục vụ giao diện.
            </p>
          </BlurFade>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-4 md:grid-cols-2">
          {products.map((product, index) => (
            <BlurFade key={product.id} delay={0.08 * (index + 1)}>
              <Card className="h-full">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{product.category}</Badge>
                    <Badge
                      variant={
                        product.status === "active" ? "default" : "outline"
                      }
                    >
                      {product.status === "active" ? "Đang bán" : "Sắp ra mắt"}
                    </Badge>
                  </div>
                  <CardTitle className="mt-2">{product.name}</CardTitle>
                  <CardDescription>{product.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-xl font-semibold text-[#ee0033]">
                    {product.price}
                  </p>
                </CardContent>
                <CardFooter>
                  <Button
                    nativeButton={false}
                    render={<Link href="/lien-he" />}
                    className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
                  >
                    Tư vấn ngay
                  </Button>
                </CardFooter>
              </Card>
            </BlurFade>
          ))}
        </div>
      </section>
    </div>
  );
}
