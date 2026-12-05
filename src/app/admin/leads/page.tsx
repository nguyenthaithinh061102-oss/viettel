import type { Metadata } from "next";
import { LeadsTable } from "@/components/admin/leads-table";

export const metadata: Metadata = {
  title: "Khách đăng ký",
};

export default function AdminLeadsPage() {
  return (
    <LeadsTable
      title="Khách đăng ký"
      description="Yêu cầu tư vấn từ form liên hệ. Cập nhật trạng thái xử lý trên từng dòng."
    />
  );
}
