import type { Metadata } from "next";
import { LeadsTable } from "@/components/admin/leads-table";

export const metadata: Metadata = {
  title: "Khách đăng ký",
};

export default function AdminLeadsPage() {
  return (
    <LeadsTable
      title="Khách đăng ký"
      description="Tin nhắn khách gửi từ form liên hệ. Bấm vào một dòng để xem đủ thông tin."
    />
  );
}
