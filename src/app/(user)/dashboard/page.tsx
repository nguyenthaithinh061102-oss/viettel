import type { Metadata } from "next";
import { AuthGuard } from "@/components/auth/auth-guard";
import { LogoutButton } from "@/components/auth/logout-button";
import { UserProfile } from "@/components/auth/user-profile";

export const metadata: Metadata = {
  title: "Tài khoản",
};

export default function DashboardPage() {
  return (
    <AuthGuard>
      <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-semibold tracking-tight">Tài khoản</h1>
          <LogoutButton />
        </div>

        <UserProfile />
      </div>
    </AuthGuard>
  );
}
