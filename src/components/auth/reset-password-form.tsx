"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { useAuth } from "@/components/auth/auth-provider";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getAuthErrorMessage } from "@/lib/auth/errors";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function ResetPasswordForm() {
  const { user, loading, resolved, ensureAuth } = useAuth();
  const router = useRouter();

  useEffect(() => {
    ensureAuth();
  }, [ensureAuth]);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    if (!user) {
      setError(
        "Phiên đặt lại mật khẩu không hợp lệ hoặc đã hết hạn. Vui lòng yêu cầu liên kết mới."
      );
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
      const { error: updateError } = await supabase.auth.updateUser({
        password,
      });

      if (updateError) {
        setError(
          getAuthErrorMessage(updateError, "Không thể cập nhật mật khẩu.")
        );
        return;
      }

      setSuccess("Đã cập nhật mật khẩu. Đang chuyển về trang đăng nhập...");
      setTimeout(() => {
        router.replace("/login");
      }, 1200);
    } catch (err) {
      setError(getAuthErrorMessage(err, "Không thể cập nhật mật khẩu."));
    } finally {
      setPending(false);
    }
  }

  if (!resolved || loading) {
    return <p className="text-sm text-muted-foreground">Đang kiểm tra phiên...</p>;
  }

  if (!user) {
    return (
      <div className="space-y-4">
        <Alert variant="destructive">
          <AlertTitle>Liên kết không hợp lệ</AlertTitle>
          <AlertDescription>
            Phiên đặt lại mật khẩu đã hết hạn hoặc không hợp lệ.
          </AlertDescription>
        </Alert>
        <p className="text-center text-sm">
          <Link
            href="/forgot-password"
            className="font-medium text-foreground underline"
          >
            Gửi lại email đặt lại mật khẩu
          </Link>
        </p>
      </div>
    );
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit} noValidate>
      {error ? (
        <Alert variant="destructive">
          <AlertTitle>Cập nhật thất bại</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}

      {success ? (
        <Alert>
          <AlertTitle>Thành công</AlertTitle>
          <AlertDescription>{success}</AlertDescription>
        </Alert>
      ) : null}

      <div className="space-y-2">
        <Label htmlFor="reset-password">Mật khẩu mới</Label>
        <Input
          id="reset-password"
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
        <Label htmlFor="reset-confirm">Xác nhận mật khẩu mới</Label>
        <Input
          id="reset-confirm"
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
        {pending ? "Đang cập nhật..." : "Cập nhật mật khẩu"}
      </Button>
    </form>
  );
}
