"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchOwnRole, profileErrorMessage } from "@/lib/profiles";

type AdminGuardProps = {
  children: ReactNode;
};

export function AdminGuard({ children }: AdminGuardProps) {
  const { user, loading, configError } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [role, setRole] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (loading || configError) return;

    if (!user) {
      setReady(false);
      const next = encodeURIComponent(pathname || "/admin");
      router.replace(`/login?next=${next}`);
      return;
    }

    let mounted = true;
    setReady(false);
    setError(null);

    fetchOwnRole(user.id).then(({ data, error: roleError }) => {
      if (!mounted) return;

      if (roleError) {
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
  }, [configError, loading, pathname, router, user]);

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
        <Button nativeButton={false} render={<Link href="/" />}>
          Về trang chủ
        </Button>
      </div>
    );
  }

  if (role !== "admin") {
    return (
      <div className="mx-auto max-w-lg space-y-4 p-6">
        <h1 className="text-xl font-semibold">Không có quyền admin</h1>
        <p className="text-sm text-muted-foreground">
          Tài khoản này chưa được gán role admin trong bảng profiles.
        </p>
        <Button nativeButton={false} render={<Link href="/" />}>
          Về trang chủ
        </Button>
      </div>
    );
  }

  return <>{children}</>;
}
