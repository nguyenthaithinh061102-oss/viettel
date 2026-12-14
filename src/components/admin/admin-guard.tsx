"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AdminAccessProvider } from "@/components/admin/admin-access";
import { canEditAdmin, canViewAdmin } from "@/lib/admin-role";
import {
  fetchOwnRole,
  isProfileSessionError,
  profileErrorMessage,
  profileSessionMessage,
  redirectToLoginForProfileSession,
} from "@/lib/profiles";

type AdminGuardProps = {
  children: ReactNode;
};

function leaveAdmin(path: string) {
  if (typeof window === "undefined") return;
  if (window.location.pathname + window.location.search === path) return;
  window.location.replace(path);
}

export function AdminGuard({ children }: AdminGuardProps) {
  const { user, loading, configError, ensureAuth } = useAuth();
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
    if (configError || user) return;

    if (!loading) {
      leaveAdmin("/");
      return;
    }

    const timer = window.setTimeout(() => leaveAdmin("/"), 2500);
    return () => window.clearTimeout(timer);
  }, [configError, loading, user]);

  useEffect(() => {
    if (configError || loading || !user) return;

    let mounted = true;

    fetchOwnRole(user.id).then(({ data, error: roleError }) => {
      if (!mounted) return;

      if (roleError) {
        if (isProfileSessionError(roleError)) {
          void redirectToLoginForProfileSession();
        }
        setRole(null);
        setError(profileErrorMessage(roleError));
      } else {
        setRole(data?.role ?? null);
      }

      setReady(true);
    });

    return () => {
      mounted = false;
    };
  }, [configError, loading, user]);

  useEffect(() => {
    if (!ready || loading || !user || error) return;
    if (!canViewAdmin(role)) leaveAdmin("/khong-co-quyen");
  }, [error, loading, ready, role, user]);

  if (configError) {
    return (
      <div className="mx-auto max-w-lg p-6 text-sm text-destructive">
        {configError}
      </div>
    );
  }

  if (loading || !user || !ready) {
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
        <Button
          nativeButton={false}
          render={<Link href={error === profileSessionMessage ? "/login" : "/"} />}
        >
          {error === profileSessionMessage ? "Đăng nhập lại" : "Về trang chủ"}
        </Button>
      </div>
    );
  }

  if (!canViewAdmin(role)) {
    return (
      <div className="mx-auto w-full max-w-3xl space-y-4 p-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  return (
    <AdminAccessProvider canEdit={canEditAdmin(role)}>
      {children}
    </AdminAccessProvider>
  );
}
