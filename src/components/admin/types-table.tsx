"use client";

import { useEffect, useMemo, useState } from "react";
import { AdminListHeader } from "@/components/admin/admin-list-header";
import { AdminRowActions } from "@/components/admin/admin-row-actions";
import { AdminSelect } from "@/components/admin/admin-select";
import { AdminSortHead } from "@/components/admin/admin-sort-head";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import {
  adminTypeSourceHref,
  loadExtractedAdminTypes,
} from "@/lib/admin-type-index";
import { sortRows, useAdminSort } from "@/lib/admin-sort";
import { adminTypeDomainLabel } from "@/lib/data";
import type { AdminType, AdminTypeDomain } from "@/types";

const domainFilterOptions = [
  { value: "all", label: "Tất cả nhóm" },
  ...(Object.entries(adminTypeDomainLabel) as [AdminTypeDomain, string][]).map(
    ([value, label]) => ({ value, label })
  ),
];

const activeFilterOptions = [
  { value: "all", label: "Tất cả" },
  { value: "active", label: "Đang dùng" },
  { value: "inactive", label: "Ẩn" },
];

type TypesTableProps = {
  title: string;
  description: string;
};

export function TypesTable({ title, description }: TypesTableProps) {
  const [items, setItems] = useState<AdminType[]>([]);
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState("all");
  const [active, setActive] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    loadExtractedAdminTypes().then(({ items: next, error: loadError }) => {
      if (!mounted) return;
      setItems(next);
      setError(loadError);
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (domain !== "all" && item.domain !== domain) return false;
      if (active === "active" && !item.active) return false;
      if (active === "inactive" && item.active) return false;
      if (!q) return true;
      return (
        item.label.toLowerCase().includes(q) ||
        item.value.toLowerCase().includes(q) ||
        adminTypeDomainLabel[item.domain].toLowerCase().includes(q)
      );
    });
  }, [items, query, domain, active]);

  const sort = useAdminSort("label");
  const sorted = useMemo(
    () =>
      sortRows(filtered, sort.direction, (item) => {
        switch (sort.key) {
          case "value":
            return item.value;
          case "domain":
            return adminTypeDomainLabel[item.domain];
          case "status":
            return item.domain === "lead-status" ? "Mới" : item.active ? "Đang dùng" : "Ẩn";
          case "createdAt":
            return item.createdAt;
          case "updatedAt":
            return item.updatedAt;
          default:
            return item.label;
        }
      }),
    [filtered, sort.direction, sort.key]
  );

  function resetFilters() {
    setQuery("");
    setDomain("all");
    setActive("all");
  }

  return (
    <div className="space-y-6">
      <AdminListHeader title={title} description={description} />

      {error ? (
        <p className="rounded-xl bg-white p-4 text-sm text-[#ee0033] ring-1 ring-[#ee0033]/20">
          {error}
        </p>
      ) : null}

      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:max-w-3xl">
          <div className="space-y-2">
            <Label htmlFor="type-search">Tìm kiếm</Label>
            <Input
              id="type-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Tên, mã, nhóm…"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="type-domain-filter">Nhóm</Label>
            <AdminSelect
              id="type-domain-filter"
              value={domain}
              onValueChange={setDomain}
              options={domainFilterOptions}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="type-active-filter">Trạng thái</Label>
            <AdminSelect
              id="type-active-filter"
              value={active}
              onValueChange={setActive}
              options={activeFilterOptions}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">
            {loading
              ? "Đang lấy danh mục từ các mục khác…"
              : `Hiển thị ${filtered.length}/${items.length} danh mục`}
          </p>
          <Button type="button" variant="outline" size="sm" onClick={resetFilters}>
            Xóa bộ lọc
          </Button>
        </div>

        <div className="min-w-0 overflow-hidden rounded-xl ring-1 ring-foreground/10">
          <Table>
            <TableHeader>
              <TableRow>
                <AdminSortHead label="Tên hiển thị" column="label" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Mã" column="value" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Nhóm" column="domain" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Trạng thái" column="status" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} />
                <AdminSortHead label="Ngày tạo" column="createdAt" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} className="hidden md:table-cell" />
                <AdminSortHead label="Cập nhật" column="updatedAt" sortKey={sort.key} direction={sort.direction} onSort={sort.toggle} className="hidden md:table-cell" />
                <TableHead className="whitespace-nowrap text-right">Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="text-center text-muted-foreground"
                  >
                    {loading ? "Đang tải…" : "Không có danh mục phù hợp."}
                  </TableCell>
                </TableRow>
              ) : (
                sorted.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.label}</TableCell>
                    <TableCell className="font-mono text-xs">{item.value}</TableCell>
                    <TableCell>{adminTypeDomainLabel[item.domain]}</TableCell>
                    <TableCell>
                      <Badge variant={item.active ? "default" : "secondary"}>
                        {item.domain === "lead-status"
                          ? "Mới"
                          : item.active
                            ? "Đang dùng"
                            : "Ẩn"}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden whitespace-nowrap text-muted-foreground md:table-cell">
                      {item.createdAt}
                    </TableCell>
                    <TableCell className="hidden whitespace-nowrap text-muted-foreground md:table-cell">
                      {item.updatedAt}
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-right">
                      <AdminRowActions editHref={adminTypeSourceHref(item.domain)} />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
