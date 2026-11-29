"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export function RegisterSuccessBanner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const showFromQuery = searchParams.get("registered") === "1";
  const [dismissed, setDismissed] = useState(false);

  if (!showFromQuery || dismissed) return null;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6">
      <Alert className="border-[#ee0033]/30 bg-white text-foreground">
        <AlertTitle>Đăng ký thành công</AlertTitle>
        <AlertDescription className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span>
            Vui lòng kiểm tra email để xác nhận tài khoản, sau đó đăng nhập.
          </span>
          <div className="flex gap-2">
            <Button
              nativeButton={false}
              render={<Link href="/login" />}
              size="sm"
              className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
            >
              Đăng nhập
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => {
                setDismissed(true);
                router.replace("/");
              }}
            >
              Đóng
            </Button>
          </div>
        </AlertDescription>
      </Alert>
    </div>
  );
}
