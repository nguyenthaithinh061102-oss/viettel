"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import { Loader2 } from "lucide-react";
import { useAdminAccess } from "@/components/admin/admin-access";
import { toast } from "@/components/admin/admin-toast";
import { AdminSortHead } from "@/components/admin/admin-sort-head";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import {
  contactMessageErrorMessage,
  deleteContactMessage,
  fetchContactMessages,
  markContactMessageRead,
  type ContactMessage,
} from "@/lib/contact-messages";

function formatTime(value: string) {
  return new Date(value).toLocaleString("vi-VN");
}

export function ContactMessagesTable() {
  const { canEdit } = useAdminAccess();
  const [rows, setRows] = useState<ContactMessage[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [openId, setOpenId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const sort = useAdminSort("created_at");
  const sorted = useMemo(
    () =>
      sortRows(rows, sort.direction, (row) => {
        switch (sort.key) {
          case "name":
            return row.name;
          case "phone":
            return row.phone;
          case "place":
            return `${row.package_name} ${row.area_name}`;
          case "status":
            return row.status === "new" ? "Mới" : "Đã tư vấn";
          default:
            return row.created_at;
        }
      }),
    [rows, sort.direction, sort.key]
  );

  useEffect(() => {
    let mounted = true;

    fetchContactMessages().then(({ data, error: fetchError }) => {
      if (!mounted) return;

      if (fetchError) {
        setError(contactMessageErrorMessage(fetchError));
        setRows([]);
      } else {
        setRows((data ?? []) as ContactMessage[]);
      }

      setLoading(false);
    });

    return () => {
      mounted = false;
    };
  }, []);

  async function markRead(id: string) {
    setBusyId(id);
    const { error: updateError } = await markContactMessageRead(id);
    setBusyId(null);

    if (updateError) {
      setError(contactMessageErrorMessage(updateError));
      return;
    }

    setRows((current) =>
      current.map((row) => (row.id === id ? { ...row, status: "read" } : row))
    );
  }

  async function remove(id: string) {
    const confirmed = window.confirm("Xóa tin nhắn này?");
    if (!confirmed) return;

    setDeletingId(id);
    const { error: deleteError } = await deleteContactMessage(id);
    setDeletingId(null);

    if (deleteError) {
      setError(contactMessageErrorMessage(deleteError));
      toast({
        title: "Chưa xóa được tin nhắn",
        description: contactMessageErrorMessage(deleteError),
        tone: "destructive",
      });
      return;
    }

    setRows((current) => current.filter((row) => row.id !== id));
    if (openId === id) setOpenId(null);
    toast({
      title: "Đã xóa tin nhắn",
      description: "Tin nhắn đã được gỡ khỏi danh sách.",
    });
  }

  if (loading) {
    return <Skeleton className="h-40 w-full" />;
  }

  if (error && rows.length === 0) {
    return (
      <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
        {error}
      </p>
    );
  }

  const unread = rows.filter((row) => row.status === "new").length;

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">
        {rows.length === 0
          ? "Chưa có tin nhắn nào."
          : `${rows.length} tin nhắn${unread ? ` · ${unread} chưa xem` : ""}.`}
      </p>
      {error ? (
        <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
          {error}
        </p>
      ) : null}
      {rows.length === 0 ? null : (
        <div className="min-w-0 overflow-hidden rounded-xl ring-1 ring-foreground/10">
          <Table>
            <TableHeader>
              <TableRow>
                <AdminSortHead label="Thời gian" column="created_at" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Họ tên" column="name" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Điện thoại" column="phone" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Gói / khu vực" column="place" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Trạng thái" column="status" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
              </TableRow>
            </TableHeader>
            <TableBody>
              {sorted.map((row) => {
                const open = openId === row.id;
                return (
                  <Fragment key={row.id}>
                    <TableRow
                      className="cursor-pointer"
                      onClick={() => setOpenId(open ? null : row.id)}
                    >
                      <TableCell className="whitespace-nowrap">
                        {formatTime(row.created_at)}
                      </TableCell>
                      <TableCell className="font-medium">{row.name}</TableCell>
                      <TableCell>
                        <a
                          href={`tel:${row.phone}`}
                          className="underline"
                          onClick={(event) => event.stopPropagation()}
                        >
                          {row.phone}
                        </a>
                      </TableCell>
                      <TableCell>
                        <div>{row.package_name || "—"}</div>
                        <div className="text-muted-foreground">
                          {row.area_name || "—"}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={row.status === "new" ? "default" : "secondary"}
                        >
                          {row.status === "new" ? "Mới" : "Đã tư vấn"}
                        </Badge>
                      </TableCell>
                    </TableRow>
                    {open ? (
                      <TableRow key={`${row.id}-detail`}>
                        <TableCell colSpan={5} className="bg-muted/40">
                          <div className="space-y-3 py-1">
                            <p className="text-sm">
                              <span className="text-muted-foreground">
                                Email:{" "}
                              </span>
                              {row.email ? (
                                <a
                                  href={`mailto:${row.email}`}
                                  className="underline"
                                >
                                  {row.email}
                                </a>
                              ) : (
                                "—"
                              )}
                            </p>
                            <p className="text-sm">
                              <span className="text-muted-foreground">
                                Địa chỉ chi tiết:{" "}
                              </span>
                              {row.address?.trim() || "—"}
                            </p>
                            <p className="whitespace-pre-wrap text-sm">
                              {row.message || "Không có nội dung thêm."}
                            </p>
                            {canEdit ? (
                              <div className="flex flex-wrap gap-2">
                                {row.status === "new" ? (
                                  <Button
                                    size="sm"
                                    disabled={busyId === row.id}
                                    onClick={() => markRead(row.id)}
                                  >
                                    Đánh dấu đã tư vấn
                                  </Button>
                                ) : null}
                                <Button
                                  size="sm"
                                  variant="outline"
                                  disabled={busyId === row.id || deletingId === row.id}
                                  onClick={() => remove(row.id)}
                                >
                                  {deletingId === row.id ? (
                                    <Loader2 className="size-4 animate-spin" aria-hidden />
                                  ) : null}
                                  {deletingId === row.id ? "Đang xóa…" : "Xóa"}
                                </Button>
                              </div>
                            ) : null}
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : null}
                  </Fragment>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
