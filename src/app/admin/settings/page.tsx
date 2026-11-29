import type { Metadata } from "next";
import { SettingsForm } from "@/components/admin/settings-form";

export const metadata: Metadata = {
  title: "Cài đặt",
};

export default function AdminSettingsPage() {
  return <SettingsForm />;
}
