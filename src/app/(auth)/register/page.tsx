import type { Metadata } from "next";
import { AuthCard } from "@/components/auth/auth-card";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Đăng ký",
};

export default function RegisterPage() {
  return (
    <AuthCard
      title="Tạo tài khoản"
      description="Đăng ký tài khoản mới. Có thể cần xác nhận email."
    >
      <RegisterForm />
    </AuthCard>
  );
}
