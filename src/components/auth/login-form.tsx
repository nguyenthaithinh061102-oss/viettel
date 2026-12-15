"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { useAuth } from "@/components/auth/auth-provider";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getAuthErrorMessage, isValidEmail } from "@/lib/auth/errors";
import {
  readRememberLogin,
  writeRememberLogin,
} from "@/lib/auth/remember-login";
import { safeNextPath } from "@/lib/auth/redirect";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, loading, resolved, ensureAuth } = useAuth();
  const nextPath = safeNextPath(searchParams.get("next"));

  useEffect(() => {
    ensureAuth();
  }, [ensureAuth]);

  useEffect(() => {
    if (resolved && !loading && user) {
      router.replace(nextPath);
    }
  }, [loading, nextPath, resolved, router, user]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    setRemember(readRememberLogin() === true);
  }, []);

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
    const previousRemember = readRememberLogin();
    writeRememberLogin(remember);

    try {
      const supabase = createSupabaseBrowserClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError) {
        writeRememberLogin(previousRemember);
        setError(getAuthErrorMessage(signInError, "Đăng nhập thất bại."));
        return;
      }

      router.replace(nextPath);
    } catch (err) {
      writeRememberLogin(previousRemember);
      setError(getAuthErrorMessage(err, "Đăng nhập thất bại."));
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit} noValidate>
      {error ? (
        <Alert variant="destructive">
          <AlertTitle>Không thể đăng nhập</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}

      <div className="space-y-2">
        <Label htmlFor="login-email">Email</Label>
        <Input
          id="login-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={pending}
          placeholder="ban@email.com"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="login-password">Mật khẩu</Label>
        <Input
          id="login-password"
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

      <div className="flex items-center justify-between gap-3">
        <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm">
          <Checkbox
            id="login-remember"
            checked={remember}
            onCheckedChange={(checked) => setRemember(checked === true)}
            disabled={pending}
          />
          Ghi nhớ mật khẩu
        </label>
        <Link
          href="/forgot-password"
          className="text-xs text-muted-foreground hover:text-foreground max-md:inline-flex max-md:min-h-11 max-md:items-center"
        >
          Quên mật khẩu?
        </Link>
      </div>

      <Button
        type="submit"
        className="w-full bg-[#ee0033] text-white hover:bg-[#d4002d]"
        disabled={pending}
      >
        {pending ? "Đang đăng nhập..." : "Đăng nhập"}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Chưa có tài khoản?{" "}
        <Link href="/register" className="font-medium text-foreground underline">
          Đăng ký
        </Link>
      </p>
    </form>
  );
}
