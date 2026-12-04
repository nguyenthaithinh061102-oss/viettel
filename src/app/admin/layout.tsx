import type { Metadata } from "next";
import { AdminGuard } from "@/components/admin/admin-guard";
import { AdminSavePreviewHost } from "@/components/admin/admin-save-preview";
import { AdminToaster } from "@/components/admin/admin-toast";
import { AdminMobileNav } from "@/components/layout/admin-mobile-nav";
import { AdminSidebar } from "@/components/layout/admin-sidebar";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminGuard>
      <div className="flex min-h-screen bg-[#f7f2f3]">
        <div className="hidden md:block">
          <AdminSidebar />
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <AdminMobileNav />
          <div className="min-w-0 flex-1 overflow-x-hidden overflow-y-auto p-4 sm:p-6">{children}</div>
        </div>
        <AdminToaster />
        <AdminSavePreviewHost />
      </div>
    </AdminGuard>
  );
}
