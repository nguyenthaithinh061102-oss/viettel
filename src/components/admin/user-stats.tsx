"use client";

import { useEffect, useState } from "react";
import { Users } from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  fetchProfileCount,
  isProfileSessionError,
  profileErrorMessage,
  redirectToLoginForProfileSession,
} from "@/lib/profiles";

export function UserStats() {
  const [count, setCount] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    fetchProfileCount().then(({ count: nextCount, error: fetchError }) => {
      if (!mounted) return;

      if (fetchError) {
        if (isProfileSessionError(fetchError)) {
          void redirectToLoginForProfileSession();
          return;
        }
        setError(profileErrorMessage(fetchError));
        setCount(null);
      } else {
        setCount(nextCount ?? 0);
      }
    });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <Card className="max-w-sm">
      <CardHeader className="flex flex-row items-start justify-between">
        <div>
          <CardDescription>Người dùng đã có hồ sơ</CardDescription>
          <CardTitle className="mt-1 text-2xl">
            {error ? "—" : count === null ? "…" : count}
          </CardTitle>
          {error ? (
            <p className="mt-2 text-xs text-destructive">{error}</p>
          ) : null}
        </div>
        <Users className="size-4 text-muted-foreground" />
      </CardHeader>
    </Card>
  );
}
