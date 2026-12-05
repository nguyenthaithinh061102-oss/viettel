"use client";

import { useEffect, useMemo, useState } from "react";
import { useAdminAccess } from "@/components/admin/admin-access";
import { AdminBulkDeleteButton } from "@/components/admin/admin-bulk-delete-button";
import { AdminDeleteDialog } from "@/components/admin/admin-delete-dialog";
import { AdminListHeader } from "@/components/admin/admin-list-header";
import { AdminRowCheckbox, AdminSelectHead } from "@/components/admin/admin-row-checkbox";
import { AdminSelect } from "@/components/admin/admin-select";
import { AdminSortHead } from "@/components/admin/admin-sort-head";
import { toast } from "@/components/admin/admin-toast";
import { Badge } from "@/components/ui/badge";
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
import { sortRows, useAdminSort } from "@/lib/admin-sort";
import { notifyNewLeadCountChanged } from "@/components/admin/new-lead-count";
import {
  contactMessageErrorMessage,
  deleteContactMessage,
  fetchContactMessages,
  setContactMessageStatus,
  type ContactMessage,
} from "@/lib/contact-messages";

type InboxStatus = "moi" | "da-xem";

type InboxLead = {
  id: string;
  name: string;
  phone: string;
  email: string;
  packageName: string;
  areaName: string;
  address: string;
  note: string;
  submittedAt: string;
  submittedTime: number;
  status: InboxStatus;
  createdAt: string;
};

const statusFilterOptions = [
  { value: "all", label: "Tất cả" },
  { value: "moi", label: "Mới" },
  { value: "da-xem", label: "Đã tư vấn" },
];

const statusText: Record<InboxStatus, string> = {
  moi: "Mới",
  "da-xem": "Đã tư vấn",
};

type LeadsTableProps = {
  title: string;
  description: string;
};

function inboxStatus(status: ContactMessage["status"]): InboxStatus {
  if (status === "new") return "moi";
  return "da-xem";
}

function toLead(row: ContactMessage): InboxLead {
  const created = new Date(row.created_at).toLocaleString("vi-VN");
  return {
    id: row.id,
    name: row.name,
    phone: row.phone,
    email: row.email,
    packageName: row.package_name || "—",
    areaName: row.area_name || "—",
    address: row.address?.trim() || "",
    note: row.message,
    submittedAt: created,
    submittedTime: new Date(row.created_at).getTime(),
    status: inboxStatus(row.status),
    createdAt: created,
  };
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <p className="text-xs text-muted-foreground">{label}</p>
      <div className="text-sm">{children}</div>
    </div>
  );
}

export function LeadsTable({ title, description }: LeadsTableProps) {
  const { canEdit } = useAdminAccess();
  const [items, setItems] = useState<InboxLead[]>([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [viewing, setViewing] = useState<InboxLead | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    fetchContactMessages().then(({ data, error: fetchError }) => {
      if (!mounted) return;
      if (fetchError) {
        setError(contactMessageErrorMessage(fetchError));
        setItems([]);
      } else {
        setItems(((data ?? []) as ContactMessage[]).map(toLead));
      }
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((lead) => {
      if (status !== "all" && lead.status !== status) return false;
      if (!q) return true;
      return (
        lead.name.toLowerCase().includes(q) ||
        lead.phone.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q) ||
        lead.packageName.toLowerCase().includes(q) ||
        lead.areaName.toLowerCase().includes(q) ||
        lead.address.toLowerCase().includes(q) ||
        lead.note.toLowerCase().includes(q)
      );
    });
  }, [items, query, status]);

  const sort = useAdminSort("inbox");
  const sorted = useMemo(() => {
    if (sort.key === "inbox") {
      return [...filtered].sort((a, b) => {
        if (a.status !== b.status) return a.status === "moi" ? -1 : 1;
        return b.submittedTime - a.submittedTime;
      });
    }
    return sortRows(filtered, sort.direction, (lead) => {
      switch (sort.key) {
        case "name":
          return lead.name;
        case "phone":
          return lead.phone;
        case "email":
          return lead.email;
        case "packageName":
          return lead.packageName;
        case "areaName":
          return lead.areaName;
        case "status":
          return lead.status === "moi" ? 0 : 1;
        case "createdAt":
          return lead.createdAt;
        default:
          return lead.submittedAt;
      }
    });
  }, [filtered, sort.direction, sort.key]);

  const allSelected = useMemo(
    () => filtered.length > 0 && filtered.every((item) => selected.has(item.id)),
    [filtered, selected]
  );

  function resetFilters() {
    setQuery("");
    setStatus("all");
  }

  function toggleOne(id: string, checked: boolean) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  function toggleAll(checked: boolean) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (checked) filtered.forEach((item) => next.add(item.id));
      else filtered.forEach((item) => next.delete(item.id));
      return next;
    });
  }

  async function markRead() {
    if (!viewing) return;
    setBusy(true);
    const { error: updateError } = await setContactMessageStatus(viewing.id, "read");
    setBusy(false);
    if (updateError) {
      setError(contactMessageErrorMessage(updateError));
      return;
    }
    setItems((prev) =>
      prev.map((row) =>
        row.id === viewing.id ? { ...row, status: "da-xem" } : row
      )
    );
    setViewing(null);
    setError(null);
    notifyNewLeadCountChanged();
  }

  return (
    <div className="space-y-6">
      <AdminListHeader title={title} description={description} />

      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:max-w-xl">
          <div className="space-y-2 sm:col-span-2 lg:col-span-1">
            <Label htmlFor="lead-search">Tìm kiếm</Label>
            <Input
              id="lead-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Tên, SĐT, gói, khu vực…"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="lead-status">Trạng thái</Label>
            <AdminSelect
              id="lead-status"
              value={status}
              onValueChange={setStatus}
              options={statusFilterOptions}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">
            {loading
              ? "Đang tải tin nhắn liên hệ…"
              : `Hiển thị ${filtered.length}/${items.length} khách đăng ký`}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <AdminBulkDeleteButton
              count={selected.size}
              onClick={() => setConfirmDelete(true)}
            />
            <Button type="button" variant="outline" size="sm" onClick={resetFilters}>
              Xóa bộ lọc
            </Button>
          </div>
        </div>

        {error ? (
          <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
            {error}
          </p>
        ) : null}
        {loading ? <Skeleton className="h-40 w-full" /> : null}
        {!loading && !error ? (
          <div className="min-w-0 overflow-hidden rounded-xl ring-1 ring-foreground/10">
            <Table>
              <TableHeader>
                <TableRow>
                  <AdminSelectHead
                    checked={allSelected}
                    disabled={filtered.length === 0}
                    onCheckedChange={toggleAll}
                  />
                  <AdminSortHead label="Họ tên" column="name" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                  <AdminSortHead label="SĐT" column="phone" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                  <AdminSortHead label="Email" column="email" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                  <AdminSortHead label="Gói quan tâm" column="packageName" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                  <AdminSortHead label="Khu vực" column="areaName" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                  <AdminSortHead label="Ngày gửi" column="submittedAt" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                  <AdminSortHead label="Trạng thái" column="status" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center text-muted-foreground">
                      {items.length === 0
                        ? "Chưa có tin nhắn. Khách gửi form Liên hệ sẽ hiện ở đây."
                        : "Không có khách đăng ký phù hợp."}
                    </TableCell>
                  </TableRow>
                ) : (
                  sorted.map((lead) => (
                    <TableRow
                      key={lead.id}
                      className="cursor-pointer"
                      onClick={() => setViewing(lead)}
                    >
                      <AdminRowCheckbox
                        checked={selected.has(lead.id)}
                        onCheckedChange={(checked) => toggleOne(lead.id, checked)}
                        aria-label={`Chọn ${lead.name}`}
                      />
                      <TableCell>
                        <div className="font-medium">{lead.name}</div>
                        {lead.note ? (
                          <div className="max-w-[220px] truncate text-xs text-muted-foreground">
                            {lead.note}
                          </div>
                        ) : null}
                      </TableCell>
                      <TableCell>{lead.phone}</TableCell>
                      <TableCell>{lead.email || "—"}</TableCell>
                      <TableCell>{lead.packageName}</TableCell>
                      <TableCell>
                        <div>{lead.areaName}</div>
                        {lead.address ? (
                          <div className="max-w-[220px] truncate text-xs text-muted-foreground">
                            {lead.address}
                          </div>
                        ) : null}
                      </TableCell>
                      <TableCell className="whitespace-nowrap">{lead.submittedAt}</TableCell>
                      <TableCell>
                        <Badge variant={lead.status === "moi" ? "default" : "secondary"}>
                          {statusText[lead.status]}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        ) : null}
      </div>

      <Dialog open={Boolean(viewing)} onOpenChange={(open) => !open && setViewing(null)}>
        <DialogContent className="sm:max-w-lg">
          {viewing ? (
            <>
              <DialogHeader>
                <DialogTitle>{viewing.name}</DialogTitle>
                <DialogDescription>
                  Tin nhắn khách gửi lúc {viewing.submittedAt}. Thông tin này chỉ để xem.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 sm:grid-cols-2">
                <Detail label="Số điện thoại">
                  <a href={`tel:${viewing.phone}`} className="text-[#ee0033] hover:underline">
                    {viewing.phone}
                  </a>
                </Detail>
                <Detail label="Email">
                  {viewing.email ? (
                    <a href={`mailto:${viewing.email}`} className="hover:underline">
                      {viewing.email}
                    </a>
                  ) : (
                    "—"
                  )}
                </Detail>
                <Detail label="Gói quan tâm">{viewing.packageName}</Detail>
                <Detail label="Khu vực">{viewing.areaName}</Detail>
                <Detail label="Địa chỉ chi tiết">{viewing.address || "—"}</Detail>
                <Detail label="Trạng thái">{statusText[viewing.status]}</Detail>
                <Detail label="Ngày gửi">{viewing.submittedAt}</Detail>
              </div>
              <Detail label="Khách muốn">
                <p className="whitespace-pre-wrap rounded-lg bg-muted/50 p-3">
                  {viewing.note || "Khách không để thêm lời nhắn."}
                </p>
              </Detail>
              <DialogFooter>
                {canEdit ? (
                  <Button
                    type="button"
                    variant="outline"
                    disabled={busy || viewing.status !== "moi"}
                    onClick={() => void markRead()}
                  >
                    Đã tư vấn
                  </Button>
                ) : null}
                <Button type="button" variant="outline" onClick={() => setViewing(null)}>
                  Đóng
                </Button>
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>

      <AdminDeleteDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        description={`Xóa ${selected.size} tin nhắn? Không lấy lại được.`}
        successTitle="Đã xóa tin nhắn"
        successDescription="Tin nhắn đã được gỡ khỏi danh sách."
        onConfirm={async () => {
          const ids = [...selected];
          const results = await Promise.all(ids.map((id) => deleteContactMessage(id)));
          const failed = results.find((result) => result.error);
          if (failed?.error) {
            setError(contactMessageErrorMessage(failed.error));
            toast({
              title: "Chưa xóa được tin nhắn",
              description: contactMessageErrorMessage(failed.error),
              tone: "destructive",
            });
            return false;
          }
          setItems((prev) => prev.filter((item) => !ids.includes(item.id)));
          if (viewing && ids.includes(viewing.id)) setViewing(null);
          setSelected(new Set());
          notifyNewLeadCountChanged();
          return true;
        }}
      />
    </div>
  );
}
