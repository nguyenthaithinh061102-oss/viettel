"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  fetchProfiles,
  profileErrorMessage,
  type ProfileRow,
} from "@/lib/profiles";

function formatTime(value: string | null) {
  if (!value) return "—";
  return new Date(value).toLocaleString("vi-VN");
}

export function UsersTable() {
  const [rows, setRows] = useState<ProfileRow[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    fetchProfiles().then(({ data, error: fetchError }) => {
      if (!mounted) return;

      if (fetchError) {
        setError(profileErrorMessage(fetchError));
        setRows([]);
      } else {
        setRows((data ?? []) as ProfileRow[]);
      }

      setLoading(false);
    });

    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return <Skeleton className="h-40 w-full" />;
  }

  if (error) {
    return (
      <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
        {error}
      </p>
    );
  }

  if (rows.length === 0) {
    return (
      <p className="rounded-xl border p-4 text-sm text-muted-foreground">
        Chưa có hồ sơ nào. Chạy file supabase/migrations/010_profile_signup_security.sql
        trong SQL Editor để tạo hồ sơ cho tài khoản đã đăng ký.
      </p>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl ring-1 ring-foreground/10">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Họ tên</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Vai trò</TableHead>
            <TableHead>Đăng nhập gần nhất</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id}>
              <TableCell className="font-medium">{row.name || "—"}</TableCell>
              <TableCell>{row.email || "—"}</TableCell>
              <TableCell>
                <Badge variant={row.role === "admin" ? "default" : "secondary"}>
                  {row.role || "user"}
                </Badge>
              </TableCell>
              <TableCell>{formatTime(row.last_sign_in_at)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
