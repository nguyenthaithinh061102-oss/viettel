"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ClipboardList, FileText, Tag, Wifi } from "lucide-react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  businessInstallPromos,
  packages,
  posts,
  wifi6InstallPromos,
  wifi7InstallPromos,
} from "@/lib/content";
import { fetchContactMessages } from "@/lib/contact-messages";
import { fetchPackageEdits } from "@/lib/package-edits";
import { fetchAllPosts } from "@/lib/site-posts";

const promoCount =
  wifi6InstallPromos.length +
  wifi7InstallPromos.length +
  businessInstallPromos.length;

export function StatCards() {
  const [leadCount, setLeadCount] = useState(0);
  const [newLeadCount, setNewLeadCount] = useState(0);
  const [postCount, setPostCount] = useState(posts.length);
  const [storedPromoCount, setStoredPromoCount] = useState(promoCount);

  useEffect(() => {
    let mounted = true;
    fetchContactMessages().then(({ data, error }) => {
      if (!mounted || error || !data) return;
      setLeadCount(data.length);
      setNewLeadCount(data.filter((row) => row.status === "new").length);
    });
    fetchAllPosts().then(({ data, error }) => {
      if (!mounted || error || !data) return;
      setPostCount(data.length);
    });
    fetchPackageEdits().then(({ data, error }) => {
      if (!mounted || error || !data) return;
      const promoRows = data.filter((row) => row.slug.startsWith("__promo_"));
      if (promoRows.length === 0) return;
      setStoredPromoCount(
        promoRows.reduce(
          (sum, row) => sum + (row.details?.items?.length ?? 0),
          0
        )
      );
    });
    return () => {
      mounted = false;
    };
  }, []);

  const stats = [
  {
    title: "Gói cước",
    value: String(packages.length),
    change: `${packages.filter((item) => item.highlight).length} nổi bật`,
    icon: Wifi,
    href: "/admin/packages",
    tone: "bg-[#ee0033]/10 text-[#ee0033]",
  },
  {
    title: "Bài viết",
    value: String(postCount),
    change: "Tin tức & hỏi đáp",
    icon: FileText,
    href: "/admin/posts",
    tone: "bg-sky-500/10 text-sky-700",
  },
  {
    title: "Khách đăng ký",
    value: String(leadCount),
    change: `${newLeadCount} mới cần liên hệ`,
    icon: ClipboardList,
    href: "/admin/leads",
    tone: "bg-amber-500/10 text-amber-700",
  },
  {
    title: "Ưu đãi",
    value: String(storedPromoCount),
    change: "3 nhóm lắp đặt",
    icon: Tag,
    href: "/admin/promos",
    tone: "bg-emerald-500/10 text-emerald-700",
  },
];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <Link
          key={stat.title}
          href={stat.href}
          className="rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <Card className="h-full border-transparent bg-white/80 shadow-none ring-[#ee0033]/10 transition-colors hover:bg-white hover:ring-[#ee0033]/20">
            <CardHeader className="flex flex-row items-start justify-between">
              <div>
                <CardDescription>{stat.title}</CardDescription>
                <CardTitle className="mt-1 text-2xl">{stat.value}</CardTitle>
                <p className="mt-1 text-xs text-emerald-700">{stat.change}</p>
              </div>
              <span
                className={`flex size-9 items-center justify-center rounded-lg ${stat.tone}`}
              >
                <stat.icon className="size-4" />
              </span>
            </CardHeader>
          </Card>
        </Link>
      ))}
    </div>
  );
}
