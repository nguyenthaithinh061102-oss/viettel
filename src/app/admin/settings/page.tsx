import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Cài đặt",
};

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Cài đặt</h1>
        <p className="text-sm text-muted-foreground">
          Cấu hình website demo (UI only).
        </p>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Thông tin chung</CardTitle>
          <CardDescription>Tên và mô tả hiển thị trên site.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="site-name">Tên website</Label>
            <Input id="site-name" defaultValue="Viettel" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="site-desc">Mô tả</Label>
            <Input
              id="site-desc"
              defaultValue="Kết nối thông minh cho mọi khoảnh khắc"
            />
          </div>
          <Separator />
          <Button className="bg-[#ee0033] text-white hover:bg-[#d4002d]">
            Lưu thay đổi
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
