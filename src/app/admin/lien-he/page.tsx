import type { Metadata } from "next";
import { ContactMessagesTable } from "@/components/admin/contact-messages-table";

export const metadata: Metadata = {
  title: "Tin nhắn liên hệ",
};

export default function AdminContactPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Liên hệ</h1>
        <p className="text-sm text-muted-foreground">
          Tin nhắn khách gửi từ trang Liên hệ.
        </p>
      </div>
      <ContactMessagesTable />
    </div>
  );
}
