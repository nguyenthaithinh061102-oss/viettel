import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, ShoppingCart, TrendingUp, Users } from "lucide-react";

const stats = [
  {
    title: "Người dùng",
    value: "12.480",
    change: "+8.2%",
    icon: Users,
  },
  {
    title: "Sản phẩm",
    value: "48",
    change: "+3",
    icon: Package,
  },
  {
    title: "Đơn tháng này",
    value: "1.924",
    change: "+12%",
    icon: ShoppingCart,
  },
  {
    title: "Doanh thu",
    value: "2.4 tỷ",
    change: "+5.6%",
    icon: TrendingUp,
  },
];

export function StatCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-start justify-between">
            <div>
              <CardDescription>{stat.title}</CardDescription>
              <CardTitle className="mt-1 text-2xl">{stat.value}</CardTitle>
              <p className="mt-1 text-xs text-emerald-600">{stat.change}</p>
            </div>
            <stat.icon className="size-4 text-muted-foreground" />
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}
