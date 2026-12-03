"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  fetchContactMessages,
  type ContactMessage,
} from "@/lib/contact-messages";
import { getAdminTypeOptions } from "@/lib/data";
import type { LeadStatus } from "@/types";

const statusLabel = Object.fromEntries(
  getAdminTypeOptions("lead-status").map((item) => [item.value, item.label])
) as Record<LeadStatus, string>;

export function DashboardRecentLeads() {
  const [recent, setRecent] = useState<
    {
      id: string;
      name: string;
      phone: string;
      packageName: string;
      areaName: string;
      status: LeadStatus;
      submittedAt: string;
    }[]
  >([]);

  useEffect(() => {
    let mounted = true;
    fetchContactMessages().then(({ data, error }) => {
      if (!mounted || error || !data) return;
      setRecent(
        (data as ContactMessage[])
          .filter((row) => row.status !== "off")
          .slice(0, 5)
          .map((row) => ({
          id: row.id,
          name: row.name,
          phone: row.phone,
          packageName: row.package_name || "—",
          areaName: row.area_name || "—",
          status: row.status === "read" ? "da-lien-he" : "moi",
          submittedAt: new Date(row.created_at).toLocaleString("vi-VN"),
        }))
      );
    });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <Card className="border-transparent bg-white/80 ring-[#ee0033]/10">
      <CardHeader className="flex flex-row items-start justify-between gap-3">
        <div>
          <CardTitle>Khách đăng ký gần đây</CardTitle>
          <CardDescription>
            Yêu cầu tư vấn mới nhất từ form liên hệ.
          </CardDescription>
        </div>
        <Button
          variant="outline"
          size="sm"
          nativeButton={false}
          render={<Link href="/admin/leads" />}
        >
          Xem tất cả
        </Button>
      </CardHeader>
      <CardContent className="space-y-3">
        {recent.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Chưa có tin nhắn từ form liên hệ.
          </p>
        ) : null}
        {recent.map((lead) => (
          <Link
            key={lead.id}
            href="/admin/leads"
            className="flex items-start justify-between gap-3 rounded-lg border px-3 py-2 transition-colors hover:bg-muted/40"
          >
            <div className="min-w-0">
              <p className="truncate font-medium">{lead.name}</p>
              <p className="truncate text-xs text-muted-foreground">
                {lead.phone} · {lead.packageName} · {lead.areaName}
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1">
              <Badge variant={lead.status === "moi" ? "default" : "secondary"}>
                {statusLabel[lead.status]}
              </Badge>
              <span className="text-[11px] text-muted-foreground">
                {lead.submittedAt}
              </span>
            </div>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
