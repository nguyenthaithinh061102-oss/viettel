import { AdminGuard } from "@/components/admin/admin-guard";
import { AdminMobileNav } from "@/components/layout/admin-mobile-nav";
import { AdminSidebar } from "@/components/layout/admin-sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminGuard>
      <div className="flex min-h-screen bg-muted/30">
        <div className="hidden md:block">
          <AdminSidebar />
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <AdminMobileNav />
          <div className="flex-1 overflow-auto p-4 sm:p-6">{children}</div>
        </div>
      </div>
    </AdminGuard>
  );
}
