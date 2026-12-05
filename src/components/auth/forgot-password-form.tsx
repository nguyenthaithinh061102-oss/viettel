"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getAuthErrorMessage, isValidEmail } from "@/lib/auth/errors";
import {
  createSupabaseBrowserClient,
  getSiteUrl,
} from "@/lib/supabase/client";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    if (!isValidEmail(email)) {
      setError("Email không hợp lệ.");
      return;
    }

    setPending(true);

    try {
      const supabase = createSupabaseBrowserClient();
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo: `${getSiteUrl()}/auth/callback?next=/reset-password`,
        }
      );

      if (resetError) {
        setError(
          getAuthErrorMessage(resetError, "Không thể gửi email đặt lại mật khẩu.")
        );
        return;
      }

      setSuccess(
        "Nếu email tồn tại trong hệ thống, bạn sẽ nhận được liên kết đặt lại mật khẩu."
      );
    } catch (err) {
      setError(
        getAuthErrorMessage(err, "Không thể gửi email đặt lại mật khẩu.")
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit} noValidate>
      {error ? (
        <Alert variant="destructive">
          <AlertTitle>Gửi email thất bại</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}

      {success ? (
        <Alert>
          <AlertTitle>Đã gửi yêu cầu</AlertTitle>
          <AlertDescription>{success}</AlertDescription>
        </Alert>
      ) : null}

      <div className="space-y-2">
        <Label htmlFor="forgot-email">Email</Label>
        <Input
          id="forgot-email"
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

      <Button
        type="submit"
        className="w-full bg-[#ee0033] text-white hover:bg-[#d4002d]"
        disabled={pending}
      >
        {pending ? "Đang gửi..." : "Gửi liên kết đặt lại"}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        <Link href="/login" className="font-medium text-foreground underline">
          Quay lại đăng nhập
        </Link>
      </p>
    </form>
  );
}
