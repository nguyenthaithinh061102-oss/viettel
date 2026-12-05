"use client";

import { useMemo, useState } from "react";
import { AdminBulkDeleteButton } from "@/components/admin/admin-bulk-delete-button";
import { AdminDeleteDialog } from "@/components/admin/admin-delete-dialog";
import { AdminListHeader } from "@/components/admin/admin-list-header";
import { AdminRowActions } from "@/components/admin/admin-row-actions";
import { AdminRowCheckbox } from "@/components/admin/admin-row-checkbox";
import { AdminSelect } from "@/components/admin/admin-select";
import { AdminStatusSelect } from "@/components/admin/admin-status-select";
import { LeadForm } from "@/components/admin/lead-form";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { todayDate } from "@/lib/admin-timestamps";
import { getAdminTypeOptions, leads as initialLeads } from "@/lib/data";
import type { Lead, LeadStatus } from "@/types";

const statusFilterOptions = getAdminTypeOptions("lead-status", {
  allLabel: "Tất cả",
});
const leadStatusOptions = getAdminTypeOptions("lead-status");

type LeadsTableProps = {
  title: string;
  description: string;
};

export function LeadsTable({ title, description }: LeadsTableProps) {
  const [items, setItems] = useState(initialLeads);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [editing, setEditing] = useState<Lead | null>(null);
  const [creating, setCreating] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirmDelete, setConfirmDelete] = useState(false);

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
        lead.areaName.toLowerCase().includes(q)
      );
    });
  }, [items, query, status]);

  const allSelected = useMemo(
    () =>
      filtered.length > 0 && filtered.every((item) => selected.has(item.id)),
    [filtered, selected]
  );

  function resetFilters() {
    setQuery("");
    setStatus("all");
  }

  function openEdit(lead: Lead) {
    setCreating(false);
    setEditing(lead);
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

  return (
    <div className="space-y-6">
      <AdminListHeader
        title={title}
        description={description}
        action={
          <Button
            type="button"
            className="bg-[#ee0033] text-white hover:bg-[#d4002d]"
            onClick={() => {
              setEditing(null);
              setCreating(true);
            }}
          >
            Thêm khách
          </Button>
        }
      />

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
            Hiển thị {filtered.length}/{items.length} khách đăng ký
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <AdminBulkDeleteButton
              count={selected.size}
              onClick={() => setConfirmDelete(true)}
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={resetFilters}
            >
              Xóa bộ lọc
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl ring-1 ring-foreground/10">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10">
                  <Checkbox
                    checked={allSelected}
                    onCheckedChange={(checked) => toggleAll(Boolean(checked))}
                    aria-label="Chọn tất cả"
                    disabled={filtered.length === 0}
                  />
                </TableHead>
                <TableHead>Họ tên</TableHead>
                <TableHead>SĐT</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Gói quan tâm</TableHead>
                <TableHead>Khu vực</TableHead>
                <TableHead>Ngày gửi</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead className="hidden md:table-cell">Ngày tạo</TableHead>
                <TableHead className="hidden md:table-cell">Cập nhật</TableHead>
                <TableHead className="text-right">Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={11}
                    className="text-center text-muted-foreground"
                  >
                    Không có khách đăng ký phù hợp.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((lead) => (
                  <TableRow key={lead.id}>
                    <TableCell>
                      <AdminRowCheckbox
                        checked={selected.has(lead.id)}
                        onCheckedChange={(checked) =>
                          toggleOne(lead.id, checked)
                        }
                        aria-label={`Chọn ${lead.name}`}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{lead.name}</div>
                      {lead.note ? (
                        <div className="max-w-[180px] truncate text-xs text-muted-foreground">
                          {lead.note}
                        </div>
                      ) : null}
                    </TableCell>
                    <TableCell>{lead.phone}</TableCell>
                    <TableCell>{lead.email || "-"}</TableCell>
                    <TableCell>{lead.packageName}</TableCell>
                    <TableCell>{lead.areaName}</TableCell>
                    <TableCell>{lead.submittedAt}</TableCell>
                    <TableCell>
                      <AdminStatusSelect
                        value={lead.status}
                        options={leadStatusOptions}
                        activeValue="moi"
                        aria-label={`Trạng thái ${lead.name}`}
                        onValueChange={(next) => {
                          setItems((prev) =>
                            prev.map((row) =>
                              row.id === lead.id
                                ? {
                                    ...row,
                                    status: next as LeadStatus,
                                    updatedAt: todayDate(),
                                  }
                                : row
                            )
                          );
                        }}
                      />
                    </TableCell>
                    <TableCell className="hidden whitespace-nowrap text-muted-foreground md:table-cell">
                      {lead.createdAt}
                    </TableCell>
                    <TableCell className="hidden whitespace-nowrap text-muted-foreground md:table-cell">
                      {lead.updatedAt}
                    </TableCell>
                    <TableCell className="text-right">
                      <AdminRowActions onEdit={() => openEdit(lead)} />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <LeadForm
        open={creating || Boolean(editing)}
        onOpenChange={(open) => {
          if (!open) {
            setCreating(false);
            setEditing(null);
          }
        }}
        item={editing}
        onSave={(next) => {
          setItems((prev) => {
            const index = prev.findIndex((row) => row.id === next.id);
            if (index === -1) return [next, ...prev];
            const copy = [...prev];
            copy[index] = next;
            return copy;
          });
        }}
      />

      <AdminDeleteDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        description={`Bạn có chắc muốn xóa ${selected.size} khách đã chọn? Không thể hoàn tác trên danh sách hiện tại.`}
        onConfirm={() => {
          setItems((prev) => prev.filter((item) => !selected.has(item.id)));
          if (editing && selected.has(editing.id)) setEditing(null);
          setSelected(new Set());
        }}
      />
    </div>
  );
}
