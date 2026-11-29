import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/auth-card";
import { LoginForm } from "@/components/auth/login-form";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Đăng nhập",
};

export default function LoginPage() {
  return (
    <AuthCard
      title="Đăng nhập"
      description="Đăng nhập bằng email và mật khẩu Supabase Auth."
    >
      <Suspense fallback={<Skeleton className="h-48 w-full" />}>
        <LoginForm />
      </Suspense>
    </AuthCard>
  );
}
