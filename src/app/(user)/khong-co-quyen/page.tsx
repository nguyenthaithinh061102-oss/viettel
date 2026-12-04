import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Không có quyền",
  robots: { index: false, follow: false },
};

export default function NoAccessPage() {
  return (
    <section className="mx-auto flex min-h-[50vh] w-full max-w-lg flex-col justify-center gap-4 px-4 py-16">
      <h1 className="text-2xl font-semibold tracking-tight">Không vào được trang quản trị</h1>
      <p className="text-sm text-muted-foreground">
        Trang này chỉ dành cho tài khoản quản trị. Tài khoản thường và khách chưa đăng nhập
        không xem được danh sách gói cước, bài viết hay cài đặt.
      </p>
      <div className="flex flex-wrap gap-2">
        <Button nativeButton={false} render={<Link href="/" />}>
          Về trang chủ
        </Button>
        <Button nativeButton={false} render={<Link href="/login" />} variant="outline">
          Đăng nhập tài khoản khác
        </Button>
      </div>
    </section>
  );
}
