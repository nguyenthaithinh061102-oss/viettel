"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";

type LogoutButtonProps = {
  className?: string;
  variant?: "default" | "outline" | "ghost" | "secondary" | "destructive" | "link";
  redirectTo?: string;
};

export function LogoutButton({
  className,
  variant = "outline",
  redirectTo = "/login",
}: LogoutButtonProps) {
  const { signOut } = useAuth();
  const router = useRouter();
  const [pending, setPending] = useState(false);

  return (
    <Button
      type="button"
      variant={variant}
      className={className}
      disabled={pending}
      onClick={async () => {
        setPending(true);
        try {
          await signOut();
          router.replace(redirectTo);
        } finally {
          setPending(false);
        }
      }}
    >
      {pending ? "Đang thoát..." : "Đăng xuất"}
    </Button>
  );
}
