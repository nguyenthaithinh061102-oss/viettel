"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { EmailOtpType } from "@supabase/supabase-js";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { canViewAdmin } from "@/lib/admin-role";
import { getAuthErrorMessage } from "@/lib/auth/errors";
import { isAdminPath, safeNextPath } from "@/lib/auth/redirect";
import { fetchOwnRole } from "@/lib/profiles";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const OTP_TYPES = new Set<EmailOtpType>([
  "signup",
  "invite",
  "magiclink",
  "recovery",
  "email_change",
  "email",
]);

function AuthCallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function handleCallback() {
      const next = safeNextPath(searchParams.get("next"));

      try {
        const supabase = createSupabaseBrowserClient();

        const tokenHash = searchParams.get("token_hash");
        const typeParam = searchParams.get("type");
        const code = searchParams.get("code");

        if (tokenHash && typeParam && OTP_TYPES.has(typeParam as EmailOtpType)) {
          const { error: otpError } = await supabase.auth.verifyOtp({
            type: typeParam as EmailOtpType,
            token_hash: tokenHash,
          });

          if (otpError) {
            throw otpError;
          }
        } else if (code) {
          const { data: existing } = await supabase.auth.getSession();

          if (!existing.session) {
            const { error: exchangeError } =
              await supabase.auth.exchangeCodeForSession(code);

            if (exchangeError) {
              throw exchangeError;
            }
          }
        } else {
          const { data, error: sessionError } = await supabase.auth.getSession();

          if (sessionError) {
            throw sessionError;
          }

          if (!data.session) {
            throw new Error(
              "Không tìm thấy phiên đăng nhập. Hãy mở lại liên kết trên cùng trình duyệt đã dùng để đăng ký/đặt lại mật khẩu."
            );
          }
        }

        if (!active) return;
        let destination = next;
        if (isAdminPath(destination)) {
          const { data: userData } = await supabase.auth.getUser();
          const role = userData.user ? await fetchOwnRole(userData.user.id) : null;
          if (!canViewAdmin(role?.data?.role)) destination = "/khong-co-quyen";
        }
        router.replace(destination);
      } catch (err) {
        if (!active) return;
        setError(
          getAuthErrorMessage(
            err,
            "Không thể hoàn tất xác thực. Liên kết có thể đã hết hạn hoặc được mở ở trình duyệt khác."
          )
        );
      }
    }

    void handleCallback();

    return () => {
      active = false;
    };
  }, [router, searchParams]);

  if (error) {
    return (
      <div className="mx-auto w-full max-w-md space-y-4 p-4">
        <Alert variant="destructive">
          <AlertTitle>Xác thực thất bại</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
        <div className="space-y-2 text-center text-sm">
          <a href="/login" className="block underline">
            Quay lại đăng nhập
          </a>
          <a href="/register" className="block text-muted-foreground underline">
            Đăng ký lại
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-md space-y-3 p-4">
      <p className="text-sm text-muted-foreground">Đang xử lý xác thực...</p>
      <Skeleton className="h-8 w-full" />
      <Skeleton className="h-8 w-2/3" />
    </div>
  );
}

export default function AuthCallbackPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <Suspense
        fallback={
          <div className="w-full max-w-md space-y-3 p-4">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-2/3" />
          </div>
        }
      >
        <AuthCallbackContent />
      </Suspense>
    </div>
  );
}
