import type { Metadata } from "next";
import { PackageForm } from "@/components/admin/package-form";

export const metadata: Metadata = {
  title: "Thêm gói cước",
};

export default function AdminNewPackagePage() {
  return <PackageForm />;
}
