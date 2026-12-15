"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/components/auth/auth-provider";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getAuthErrorMessage, isValidEmail } from "@/lib/auth/errors";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function AdminLoginForm() {
  const { ensureAuth } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    ensureAuth();
  }, [ensureAuth]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!isValidEmail(email)) {
      setError("Email không hợp lệ.");
      return;
    }

    if (password.length < 6) {
      setError("Mật khẩu phải có ít nhất 6 ký tự.");
      return;
    }

    setPending(true);

    try {
      const supabase = createSupabaseBrowserClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError) {
        setError(getAuthErrorMessage(signInError, "Đăng nhập thất bại."));
        return;
      }

      // AdminGuard picks up the new session via AuthProvider and continues.
    } catch (err) {
      setError(getAuthErrorMessage(err, "Đăng nhập thất bại."));
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-md flex-col justify-center px-4 py-10">
      <div className="rounded-2xl border border-[#ee0033]/15 bg-white p-6 shadow-[0_18px_40px_-28px_rgba(17,17,17,0.35)] sm:p-8">
        <div className="mb-6 space-y-1.5">
          <p className="text-xs font-semibold tracking-wide text-[#ee0033] uppercase">
            Quản trị
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#111]">
            Đăng nhập admin
          </h1>
          <p className="text-sm text-body">
            Nhập email và mật khẩu tài khoản quản trị để vào bảng điều khiển.
          </p>
        </div>

        <form className="space-y-4" onSubmit={onSubmit} noValidate>
          {error ? (
            <Alert variant="destructive">
              <AlertTitle>Không thể đăng nhập</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : null}

          <div className="space-y-2">
            <Label htmlFor="admin-login-email">Email</Label>
            <Input
              id="admin-login-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={pending}
              placeholder="admin@email.com"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="admin-login-password">Mật khẩu</Label>
            <Input
              id="admin-login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              disabled={pending}
              placeholder="••••••••"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-[#ee0033] text-white hover:bg-[#d4002d]"
            disabled={pending}
          >
            {pending ? "Đang đăng nhập..." : "Đăng nhập"}
          </Button>
        </form>

        <p className="mt-5 text-center text-sm text-body">
          <Link href="/" className="font-medium text-[#111] underline underline-offset-2">
            Về trang chủ
          </Link>
        </p>
      </div>
    </div>
  );
}
