"use client";

import { useEffect, useMemo, useState } from "react";
import { AdminListHeader } from "@/components/admin/admin-list-header";
import { AdminSelect } from "@/components/admin/admin-select";
import { AdminSortHead } from "@/components/admin/admin-sort-head";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { sortRows, useAdminSort } from "@/lib/admin-sort";
import { getAdminTypeOptions } from "@/lib/data";
import {
  fetchProfiles,
  profileErrorMessage,
  type ProfileRow,
} from "@/lib/profiles";
import type { User } from "@/types";

const roleLabel = Object.fromEntries(
  getAdminTypeOptions("user-role").map((item) => [item.value, item.label])
) as Record<User["role"], string>;

const roleOptions = getAdminTypeOptions("user-role", { allLabel: "Tất cả" });

type UsersTableProps = {
  title: string;
  description: string;
};

function formatTime(value: string | null) {
  if (!value) return "—";
  return new Date(value).toLocaleString("vi-VN");
}

function toUser(row: ProfileRow): User {
  return {
    id: row.id,
    name: row.name?.trim() || "—",
    email: row.email?.trim() || "—",
    role: row.role === "admin" ? "quan-tri-vien" : "nguoi-xem",
    status: "hoat-dong",
    createdAt: formatTime(row.created_at),
    updatedAt: formatTime(row.last_sign_in_at),
  };
}

export function UsersTable({ title, description }: UsersTableProps) {
  const [items, setItems] = useState<User[]>([]);
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    fetchProfiles().then(({ data, error: fetchError }) => {
      if (!mounted) return;

      if (fetchError) {
        setError(profileErrorMessage(fetchError));
        setItems([]);
      } else {
        setItems(((data ?? []) as ProfileRow[]).map(toUser));
      }

      setLoading(false);
    });

    return () => {
      mounted = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((user) => {
      if (role !== "all" && user.role !== role) return false;
      if (!q) return true;
      return (
        user.name.toLowerCase().includes(q) ||
        user.email.toLowerCase().includes(q)
      );
    });
  }, [items, query, role]);

  const sort = useAdminSort("name");
  const sorted = useMemo(
    () =>
      sortRows(filtered, sort.direction, (user) => {
        switch (sort.key) {
          case "email":
            return user.email;
          case "role":
            return roleLabel[user.role] ?? user.role;
          case "createdAt":
            return user.createdAt;
          case "updatedAt":
            return user.updatedAt;
          default:
            return user.name;
        }
      }),
    [filtered, sort.direction, sort.key]
  );

  return (
    <div className="space-y-6">
      <AdminListHeader title={title} description={description} />

      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:max-w-3xl">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="user-search">Tìm kiếm</Label>
            <Input
              id="user-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Họ tên hoặc email…"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="user-role">Vai trò</Label>
            <AdminSelect
              id="user-role"
              value={role}
              onValueChange={setRole}
              options={roleOptions}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">
            {loading
              ? "Đang tải từ bảng profiles…"
              : `Hiển thị ${filtered.length}/${items.length} người dùng`}
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setQuery("");
              setRole("all");
            }}
          >
            Xóa bộ lọc
          </Button>
        </div>

        {loading ? <Skeleton className="h-40 w-full" /> : null}

        {error ? (
          <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
            {error}
          </p>
        ) : null}

        {!loading && !error ? (
          <div className="overflow-hidden rounded-xl ring-1 ring-foreground/10">
            <Table>
              <TableHeader>
                <TableRow>
                  <AdminSortHead label="Họ tên" column="name" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                  <AdminSortHead label="Email" column="email" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                  <AdminSortHead label="Vai trò" column="role" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                  <AdminSortHead label="Ngày tạo" column="createdAt" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                  <AdminSortHead label="Đăng nhập gần nhất" column="updatedAt" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      className="text-center text-muted-foreground"
                    >
                      {items.length === 0
                        ? "Chưa có hồ sơ. Nếu Authentication đã có user, chạy file supabase/migrations/010_sync_profiles.sql trong SQL Editor."
                        : "Không có người dùng phù hợp."}
                    </TableCell>
                  </TableRow>
                ) : (
                  sorted.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.name}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            user.role === "quan-tri-vien"
                              ? "default"
                              : "secondary"
                          }
                        >
                          {roleLabel[user.role]}
                        </Badge>
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-muted-foreground">
                        {user.createdAt}
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-muted-foreground">
                        {user.updatedAt}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        ) : null}
      </div>
    </div>
  );
}
