"use client";

import { useEffect, useMemo, useState } from "react";
import { Pencil } from "lucide-react";
import { AdminListHeader } from "@/components/admin/admin-list-header";
import { AdminSelect } from "@/components/admin/admin-select";
import { AdminSortHead } from "@/components/admin/admin-sort-head";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { useAdminAccess } from "@/components/admin/admin-access";
import { sortRows, useAdminSort } from "@/lib/admin-sort";
import { toDbRole, toUiRole } from "@/lib/admin-role";
import { getAdminTypeOptions } from "@/lib/data";
import {
  fetchProfiles,
  isProfileSessionError,
  profileErrorMessage,
  redirectToLoginForProfileSession,
  setProfileRole,
  type ProfileRow,
} from "@/lib/profiles";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import type { User } from "@/types";

const roleChoices: { value: User["role"]; title: string; detail: string }[] = [
  { value: "quan-tri-vien", title: "Quản trị viên", detail: "Có quyền sửa và xem" },
  { value: "quan-tri-xem", title: "Quản trị chỉ xem", detail: "Chỉ có quyền xem" },
  { value: "nguoi-xem", title: "Người dùng", detail: "Chỉ dùng website" },
];

const roleOptions = getAdminTypeOptions("user-role", { allLabel: "Tất cả" });

type UsersTableProps = {
  title: string;
  description: string;
};

type ListedUser = User & { createdTime: number | null };

const DAY_MS = 24 * 60 * 60 * 1000;
const THREE_DAYS_MS = 3 * DAY_MS;
const WEEK_MS = 7 * DAY_MS;
const MONTH_MS = 30 * DAY_MS;

const joinedOptions = [
  { value: "all", label: "Tất cả" },
  { value: "days", label: "3 ngày qua" },
  { value: "week", label: "7 ngày qua" },
  { value: "month", label: "1 tháng qua" },
];

function formatTime(value: string | null) {
  if (!value) return "—";
  return new Date(value).toLocaleString("vi-VN");
}

function isAdminRole(role: User["role"]) {
  return role === "quan-tri-vien" || role === "quan-tri-xem";
}

function roleChoice(role: User["role"]) {
  return roleChoices.find((choice) => choice.value === role) ?? roleChoices[2];
}

function toUser(row: ProfileRow): ListedUser {
  const created = row.created_at ? new Date(row.created_at) : null;
  const createdTime =
    created && !Number.isNaN(created.getTime()) ? created.getTime() : null;
  return {
    id: row.id,
    name: row.name?.trim() || "—",
    email: row.email?.trim() || "—",
    role: toUiRole(row.role),
    status: "hoat-dong",
    createdAt: formatTime(row.created_at),
    createdTime,
    updatedAt: formatTime(row.last_sign_in_at),
  };
}

export function UsersTable({ title, description }: UsersTableProps) {
  const { canEdit } = useAdminAccess();
  const [items, setItems] = useState<ListedUser[]>([]);
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("all");
  const [joined, setJoined] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selfId, setSelfId] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [grantUser, setGrantUser] = useState<User | null>(null);
  const [nextRole, setNextRole] = useState<User["role"]>("nguoi-xem");

  useEffect(() => {
    let mounted = true;

    createSupabaseBrowserClient()
      .auth.getUser()
      .then(({ data }) => {
        if (mounted) setSelfId(data.user?.id ?? null);
      });

    fetchProfiles().then(({ data, error: fetchError }) => {
      if (!mounted) return;

      if (fetchError) {
        if (isProfileSessionError(fetchError)) {
          void redirectToLoginForProfileSession();
          return;
        }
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
    const now = Date.now();
    const q = query.trim().toLowerCase();
    const matched = items.filter((user) => {
      if (role !== "all" && user.role !== role) return false;
      if (joined === "days" && (user.createdTime === null || now - user.createdTime > THREE_DAYS_MS)) {
        return false;
      }
      if (joined === "week" && (user.createdTime === null || now - user.createdTime > WEEK_MS)) {
        return false;
      }
      if (joined === "month" && (user.createdTime === null || now - user.createdTime > MONTH_MS)) {
        return false;
      }
      if (!q) return true;
      return (
        user.name.toLowerCase().includes(q) ||
        user.email.toLowerCase().includes(q)
      );
    });
    return matched;
  }, [items, query, role, joined]);

  const sort = useAdminSort("name");
  const sorted = useMemo(() => {
    const rows = sortRows(filtered, sort.direction, (user) => {
      switch (sort.key) {
        case "email":
          return user.email;
        case "role":
          return roleChoice(user.role).title;
        case "createdAt":
          return user.createdAt;
        case "updatedAt":
          return user.updatedAt;
        default:
          return user.name;
      }
    });
    return rows.sort((a, b) => {
      if (isAdminRole(a.role) === isAdminRole(b.role)) return 0;
      return isAdminRole(a.role) ? -1 : 1;
    });
  }, [filtered, sort.direction, sort.key]);

  function openGrant(user: User) {
    setGrantUser(user);
    setNextRole(user.role);
  }

  async function changeRole(user: User, next: string) {
    if (next === user.role || user.id === selfId || savingId) return false;
    const admins = items.filter((item) => item.role === "quan-tri-vien").length;
    if (user.role === "quan-tri-vien" && next !== "quan-tri-vien" && admins <= 1) {
      setError("Phải còn ít nhất một quản trị viên có quyền chỉnh sửa.");
      return false;
    }

    const previous = user.role;
    setSavingId(user.id);
    setError(null);
    setItems((current) =>
      current.map((item) =>
        item.id === user.id ? { ...item, role: next as User["role"] } : item
      )
    );
    const { error: saveError } = await setProfileRole(user.id, toDbRole(next));
    setSavingId(null);
    if (!saveError) return true;
    if (isProfileSessionError(saveError)) {
      void redirectToLoginForProfileSession();
      return false;
    }
    setError(profileErrorMessage(saveError));
    setItems((current) =>
      current.map((item) =>
        item.id === user.id ? { ...item, role: previous } : item
      )
    );
    return false;
  }

  return (
    <div className="space-y-6">
      <AdminListHeader title={title} description={description} />

      <div className="space-y-4">
        <div className="flex flex-col gap-3 sm:grid sm:w-fit sm:grid-cols-[16rem_12rem_12rem] sm:gap-x-3 sm:gap-y-2">
          <Label htmlFor="user-search" className="sm:col-start-1 sm:row-start-1">
            Tìm kiếm
          </Label>
          <Input
            id="user-search"
            className="h-8 sm:col-start-1 sm:row-start-2"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Họ tên hoặc email…"
          />
          <Label htmlFor="user-role" className="sm:col-start-2 sm:row-start-1">
            Vai trò
          </Label>
          <div className="sm:col-start-2 sm:row-start-2">
            <AdminSelect
              id="user-role"
              value={role}
              onValueChange={setRole}
              options={roleOptions}
              triggerClassName="h-8 w-full"
            />
          </div>
          <Label htmlFor="user-joined" className="sm:col-start-3 sm:row-start-1">
            Người dùng mới
          </Label>
          <div className="sm:col-start-3 sm:row-start-2">
            <AdminSelect
              id="user-joined"
              value={joined}
              onValueChange={setJoined}
              options={joinedOptions}
              triggerClassName="h-8 w-full"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">
            {loading
              ? "Đang tải danh sách người dùng…"
              : `Hiển thị ${filtered.length}/${items.length} người dùng`}
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setQuery("");
              setRole("all");
              setJoined("all");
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

        {!loading ? (
          <div className="min-w-0 overflow-hidden rounded-xl ring-1 ring-foreground/10">
            <Table>
              <TableHeader>
                <TableRow>
                  <AdminSortHead label="Họ tên" column="name" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                  <AdminSortHead label="Email" column="email" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                  <AdminSortHead label="Quyền" column="role" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                  <TableHead>Mô tả</TableHead>
                  <AdminSortHead label="Ngày tạo" column="createdAt" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                  <AdminSortHead label="Đăng nhập gần nhất" column="updatedAt" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                  <TableHead className="w-12">
                    <span className="sr-only">Đổi quyền</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      className="text-center text-muted-foreground"
                    >
                      {items.length === 0
                        ? "Chưa có người dùng nào."
                        : "Không có người dùng phù hợp."}
                    </TableCell>
                  </TableRow>
                ) : (
                  sorted.map((user) => (
                    <TableRow
                      key={user.id}
                      className={cn(
                        user.role === "quan-tri-vien" && "bg-[#fff4f6] hover:bg-[#ffe8ec]",
                        user.role === "quan-tri-xem" && "bg-[#fff8f9] hover:bg-[#fff1f4]"
                      )}
                    >
                      <TableCell className="font-medium text-foreground">
                        {user.name}
                      </TableCell>
                      <TableCell className="text-foreground">{user.email}</TableCell>
                      <TableCell>
                        <p
                          className={cn(
                            "inline-flex rounded-md px-1.5 py-0.5 text-sm whitespace-nowrap text-foreground",
                            user.role === "quan-tri-vien" && "bg-[#ee0033]/10 font-medium text-[#ee0033]",
                            user.role === "quan-tri-xem" && "bg-[#ee0033]/5 font-medium text-[#9f1239]"
                          )}
                        >
                          {roleChoice(user.role).title}
                        </p>
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-foreground">
                        {roleChoice(user.role).detail}
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-foreground">
                        {user.createdAt}
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-foreground">
                        {user.updatedAt}
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-right">
                        {canEdit && user.id !== selfId ? (
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            disabled={savingId === user.id}
                            aria-label={`Đổi quyền của ${user.name}`}
                            title="Đổi quyền"
                            onClick={() => openGrant(user)}
                          >
                            <Pencil className="size-4" />
                          </Button>
                        ) : null}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        ) : null}
      </div>

      <Dialog
        open={Boolean(grantUser)}
        onOpenChange={(open) => {
          if (!open && !savingId) setGrantUser(null);
        }}
      >
        <DialogContent className="sm:max-w-md">
          {grantUser ? (
            <>
              <DialogHeader>
                <DialogTitle>Đổi quyền</DialogTitle>
                <DialogDescription>
                  {grantUser.name !== "—" ? grantUser.name : grantUser.email}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-1">
                {roleChoices.map((choice) => {
                  const selected = nextRole === choice.value;
                  return (
                    <button
                      key={choice.value}
                      type="button"
                      disabled={Boolean(savingId)}
                      onClick={() => setNextRole(choice.value)}
                      className={cn(
                        "flex w-full items-start gap-3 rounded-lg px-3 py-2 text-left",
                        selected ? "bg-muted" : "hover:bg-muted/70"
                      )}
                    >
                      <span
                        className={cn(
                          "mt-1 flex size-3.5 shrink-0 items-center justify-center rounded-full border",
                          selected ? "border-foreground" : "border-muted-foreground/40"
                        )}
                        aria-hidden
                      >
                        {selected ? <span className="size-1.5 rounded-full bg-foreground" /> : null}
                      </span>
                      <span>
                        <span
                          className={cn(
                            "block text-sm",
                            choice.value === "quan-tri-vien" && "font-medium text-[#ee0033]",
                            choice.value === "quan-tri-xem" && "font-medium text-[#9f1239]"
                          )}
                        >
                          {choice.title}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          {choice.detail}
                        </span>
                      </span>
                    </button>
                  );
                })}
                {error ? <p className="px-3 text-sm text-destructive">{error}</p> : null}
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  disabled={Boolean(savingId)}
                  onClick={() => setGrantUser(null)}
                >
                  Hủy
                </Button>
                <Button
                  type="button"
                  disabled={Boolean(savingId) || nextRole === grantUser.role}
                  onClick={() => {
                    const user = grantUser;
                    void changeRole(user, nextRole).then((saved) => {
                      if (saved) setGrantUser(null);
                    });
                  }}
                >
                  {savingId ? "Đang lưu…" : "Lưu"}
                </Button>
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
