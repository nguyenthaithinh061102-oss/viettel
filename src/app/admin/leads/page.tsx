import type { Metadata } from "next";
import { LeadsTable } from "@/components/admin/leads-table";

export const metadata: Metadata = {
  title: "Khách đăng ký",
};

export default function AdminLeadsPage() {
  return (
    <LeadsTable
      title="Khách đăng ký"
      description="Danh sách yêu cầu tư vấn demo — không lưu thay đổi."
    />
  );
}
