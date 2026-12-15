"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { useAuth } from "@/components/auth/auth-provider";
import { AdminLoginForm } from "@/components/admin/admin-login-form";
import { AdminAccessProvider } from "@/components/admin/admin-access";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { canEditAdmin, canViewAdmin } from "@/lib/admin-role";
import {
  fetchOwnRole,
  profileErrorMessage,
  profileSessionMessage,
} from "@/lib/profiles";

type AdminGuardProps = {
  children: ReactNode;
};

export function AdminGuard({ children }: AdminGuardProps) {
  const { user, loading, resolved, configError, ensureAuth, signOut } =
    useAuth();
  const userId = user?.id ?? null;

  useEffect(() => {
    ensureAuth();
  }, [ensureAuth]);

  const [trackedUserId, setTrackedUserId] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  if (userId !== trackedUserId) {
    setTrackedUserId(userId);
    setRole(null);
    setError(null);
    setReady(false);
  }

  useEffect(() => {
    if (configError || !resolved || loading || !user) return;

    let mounted = true;

    fetchOwnRole(user.id).then(({ data, error: roleError }) => {
      if (!mounted) return;

      if (roleError) {
        setRole(null);
        setError(profileErrorMessage(roleError));
      } else {
        setRole(data?.role ?? null);
        setError(null);
      }

      setReady(true);
    });

    return () => {
      mounted = false;
    };
  }, [configError, loading, resolved, user]);

  if (configError) {
    return (
      <div className="mx-auto max-w-lg p-6 text-sm text-destructive">
        {configError}
      </div>
    );
  }

  if (!resolved || loading) {
    return (
      <div className="mx-auto w-full max-w-3xl space-y-4 p-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  if (!user) {
    return <AdminLoginForm />;
  }

  if (!ready) {
    return (
      <div className="mx-auto w-full max-w-3xl space-y-4 p-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-lg space-y-4 p-6">
        <p className="text-sm text-destructive">{error}</p>
        <div className="flex flex-wrap gap-2">
          {error === profileSessionMessage ? (
            <Button
              type="button"
              onClick={() => {
                void signOut();
              }}
            >
              Đăng nhập lại
            </Button>
          ) : null}
          <Button nativeButton={false} render={<Link href="/" />}>
            Về trang chủ
          </Button>
        </div>
      </div>
    );
  }

  if (!canViewAdmin(role)) {
    return (
      <div className="mx-auto flex min-h-[70vh] w-full max-w-md flex-col justify-center px-4 py-10">
        <div className="space-y-4 rounded-2xl border border-line bg-white p-6 sm:p-8">
          <h1 className="text-xl font-bold text-[#111]">Không có quyền admin</h1>
          <p className="text-sm leading-relaxed text-body">
            Tài khoản này đã đăng nhập nhưng chưa được cấp quyền quản trị. Liên hệ
            quản trị viên để nâng quyền, hoặc đăng nhập bằng tài khoản khác.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
              onClick={() => {
                void signOut();
              }}
            >
              Đăng xuất
            </Button>
            <Button nativeButton={false} render={<Link href="/" />}>
              Về trang chủ
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <AdminAccessProvider canEdit={canEditAdmin(role)}>
      {children}
    </AdminAccessProvider>
  );
}
