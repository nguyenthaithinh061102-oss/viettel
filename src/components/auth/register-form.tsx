"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { useAuth } from "@/components/auth/auth-provider";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  getAuthErrorMessage,
  isValidEmail,
  isValidPhone,
  normalizePhone,
} from "@/lib/auth/errors";
import {
  createSupabaseBrowserClient,
  getSiteUrl,
} from "@/lib/supabase/client";

export function RegisterForm() {
  const router = useRouter();
  const { user, loading, ensureAuth } = useAuth();

  useEffect(() => {
    ensureAuth();
  }, [ensureAuth]);

  useEffect(() => {
    if (!loading && user) {
      router.replace("/");
    }
  }, [loading, router, user]);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!isValidEmail(email)) {
      setError("Email không hợp lệ.");
      return;
    }

    if (!isValidPhone(phone)) {
      setError("Số điện thoại không hợp lệ. Ví dụ: 0912345678 hoặc +84912345678.");
      return;
    }

    if (password.length < 6) {
      setError("Mật khẩu phải có ít nhất 6 ký tự.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Mật khẩu xác nhận không khớp.");
      return;
    }

    setPending(true);

    try {
      const supabase = createSupabaseBrowserClient();
      const phoneValue = normalizePhone(phone);

      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: `${getSiteUrl()}/auth/callback?next=/`,
          data: {
            phone: phoneValue,
          },
        },
      });

      if (signUpError) {
        setError(getAuthErrorMessage(signUpError, "Đăng ký thất bại."));
        return;
      }

      setPassword("");
      setConfirmPassword("");
      setPhone("");

      if (data.session) {
        router.replace("/");
        return;
      }

      router.replace("/?registered=1");
    } catch (err) {
      setError(getAuthErrorMessage(err, "Đăng ký thất bại."));
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit} noValidate>
      {error ? (
        <Alert variant="destructive">
          <AlertTitle>Không thể đăng ký</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}

      <div className="space-y-2">
        <Label htmlFor="register-email">Email</Label>
        <Input
          id="register-email"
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
        <Label htmlFor="register-phone">Số điện thoại</Label>
        <Input
          id="register-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          required
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          disabled={pending}
          placeholder="0912345678"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="register-password">Mật khẩu</Label>
        <Input
          id="register-password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          disabled={pending}
          placeholder="Tối thiểu 6 ký tự"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="register-confirm">Xác nhận mật khẩu</Label>
        <Input
          id="register-confirm"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          required
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          disabled={pending}
          placeholder="Nhập lại mật khẩu"
        />
      </div>

      <Button
        type="submit"
        className="w-full bg-[#ee0033] text-white hover:bg-[#d4002d]"
        disabled={pending}
      >
        {pending ? "Đang đăng ký..." : "Đăng ký"}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Đã có tài khoản?{" "}
        <Link href="/login" className="font-medium text-foreground underline">
          Đăng nhập
        </Link>
      </p>
    </form>
  );
}
