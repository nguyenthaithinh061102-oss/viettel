"use client";

import Link from "next/link";
import { PackageGrid } from "@/components/site/package-grid";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ServicePackage } from "@/lib/content";

export type HomePackageTab = {
  value: string;
  label: string;
  href: string;
  items: ServicePackage[];
};

type HomePackageTabsProps = {
  tabs: HomePackageTab[];
};

export function HomePackageTabs({ tabs }: HomePackageTabsProps) {
  const defaultValue =
    tabs.find((tab) => tab.value === "wifi7")?.value ??
    tabs[0]?.value ??
    "wifi7";

  return (
    <section id="goi-cuoc" className="border-t bg-muted/20 py-14 sm:py-16">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Chọn gói phù hợp
          </h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Danh sách lấy từ dữ liệu đang lưu. Bấm tên tab để xem từng nhóm, hoặc mở trang danh mục.
          </p>
        </div>

        <Tabs defaultValue={defaultValue}>
          <div className="overflow-x-auto pb-1">
            <TabsList
              variant="line"
              className="h-auto w-max min-w-full flex-nowrap justify-start gap-1 rounded-none border-b bg-transparent p-0"
            >
              {tabs.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="shrink-0 rounded-none px-3 py-2.5 text-sm whitespace-nowrap data-active:text-[#ee0033]"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Mesh = thiết bị phủ sóng thêm · QT = băng thông quốc tế cam kết · IP
            tĩnh = địa chỉ cố định cho DN
          </p>

          {tabs.map((tab) => (
            <TabsContent key={tab.value} value={tab.value} className="mt-6">
              <PackageGrid items={tab.items} />
              <div className="mt-8 flex justify-center">
                <Button
                  nativeButton={false}
                  render={<Link href={tab.href} />}
                  variant="outline"
                  size="lg"
                >
                  Xem tất cả {tab.label}
                </Button>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
