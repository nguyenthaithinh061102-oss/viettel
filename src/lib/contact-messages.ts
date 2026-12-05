import { isValidPhone } from "@/lib/auth/errors";
import { plainDataError } from "@/lib/plain-error";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export type ContactMessage = {
  id: string;
  name: string;
  phone: string;
  email: string;
  package_slug: string;
  package_name: string;
  area_slug: string;
  area_name: string;
  address?: string;
  message: string;
  status: "new" | "read" | "off";
  created_at: string;
};

export type ContactMessageInput = {
  name: string;
  phone: string;
  email: string;
  packageSlug: string;
  packageName: string;
  areaSlug: string;
  areaName: string;
  address?: string;
  message: string;
};

const columns =
  "id, name, phone, email, package_slug, package_name, area_slug, area_name, message, status, created_at";

const columnsWithAddress = `${columns.replace(
  ", message,",
  ", address, message,"
)}`;

export function contactMessageErrorMessage(error: {
  code?: string;
  message: string;
}) {
  if (
    error.code === "PGRST205" ||
    error.code === "42P01" ||
    error.code === "42883"
  ) {
    return "Hộp tin nhắn chưa sẵn sàng. Hãy báo người phụ trách website.";
  }

  if (error.code === "42501" || error.code === "PGRST301") {
    return "Bạn chưa được phép xem hoặc sửa tin nhắn.";
  }

  if (error.message.includes("phone invalid")) {
    return "Số điện thoại chưa hợp lệ.";
  }

  if (error.message.includes("email invalid")) {
    return "Email chưa hợp lệ.";
  }

  if (error.message.includes("name required")) {
    return "Vui lòng nhập họ và tên.";
  }

  return plainDataError(error, "tin nhắn");
}

export function normalizeContactMessage(input: ContactMessageInput) {
  return {
    name: input.name.trim(),
    phone: input.phone.replace(/\s/g, ""),
    email: input.email.trim(),
    package_slug: input.packageSlug.trim(),
    package_name: input.packageName.trim(),
    area_slug: input.areaSlug.trim(),
    area_name: input.areaName.trim(),
    address: input.address?.trim() ?? "",
    message: input.message.trim(),
  };
}

function missingAddressColumn(error: { code?: string; message?: string } | null) {
  const message = (error?.message ?? "").toLowerCase();
  const code = error?.code ?? "";
  const aboutAddress =
    message.includes("address") &&
    (message.includes("schema cache") ||
      message.includes("does not exist") ||
      message.includes("column"));
  return (
    code === "PGRST204" ||
    code === "42703" ||
    message.includes("schema cache") ||
    message.includes("does not exist") ||
    aboutAddress
  );
}

export function validateContactMessage(
  input: ReturnType<typeof normalizeContactMessage>
) {
  if (input.name.length < 1 || input.name.length > 120) {
    return "Họ tên cần từ 1 đến 120 ký tự.";
  }

  if (!isValidPhone(input.phone)) {
    return "Số điện thoại chưa đúng. Ví dụ: 0978 040 606.";
  }

  if (
    input.email &&
    (input.email.length > 160 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email))
  ) {
    return "Email chưa hợp lệ.";
  }

  if (input.message.length > 2000) {
    return "Nội dung tối đa 2000 ký tự.";
  }

  if (input.package_slug.length > 80 || input.area_slug.length > 80) {
    return "Gói hoặc khu vực chưa hợp lệ.";
  }

  if (input.address.length > 300) {
    return "Địa chỉ chi tiết tối đa 300 ký tự.";
  }

  return null;
}

export async function submitContactMessage(input: ContactMessageInput) {
  const row = normalizeContactMessage(input);
  const invalid = validateContactMessage(row);

  if (invalid) {
    return { data: null, error: { message: invalid } };
  }

  const supabase = createSupabaseBrowserClient();
  const saved = await supabase.from("contact_messages").insert(row);
  if (!missingAddressColumn(saved.error)) return saved;

  const note = row.address ? `Địa chỉ chi tiết: ${row.address}` : "";
  const { address: _address, ...withoutAddress } = row;
  return supabase.from("contact_messages").insert({
    ...withoutAddress,
    message: [note, row.message].filter(Boolean).join("\n\n"),
  });
}

export async function fetchContactMessages() {
  const supabase = createSupabaseBrowserClient();
  const full = await supabase
    .from("contact_messages")
    .select(columnsWithAddress)
    .order("created_at", { ascending: false });
  if (!missingAddressColumn(full.error)) return full;
  return supabase
    .from("contact_messages")
    .select(columns)
    .order("created_at", { ascending: false });
}

export async function countNewContactMessages() {
  const supabase = createSupabaseBrowserClient();
  return supabase
    .from("contact_messages")
    .select("id", { count: "exact", head: true })
    .eq("status", "new");
}

export async function updateContactMessage(
  id: string,
  input: ContactMessageInput & { status: ContactMessage["status"] }
) {
  const row = normalizeContactMessage(input);
  const invalid = validateContactMessage(row);

  if (invalid) {
    return { data: null, error: { message: invalid } };
  }

  const supabase = createSupabaseBrowserClient();
  return supabase
    .from("contact_messages")
    .update({ ...row, status: input.status })
    .eq("id", id);
}

export async function createAdminContactMessage(
  input: ContactMessageInput & { status: ContactMessage["status"] }
) {
  const row = normalizeContactMessage(input);
  const invalid = validateContactMessage(row);

  if (invalid) {
    return { data: null, error: { message: invalid } };
  }

  const supabase = createSupabaseBrowserClient();
  const inserted = await supabase
    .from("contact_messages")
    .insert(row)
    .select("id")
    .single();

  if (inserted.error || !inserted.data || input.status === "new") {
    return inserted;
  }

  return supabase
    .from("contact_messages")
    .update({ status: "read" })
    .eq("id", inserted.data.id);
}

export async function setContactMessageStatus(
  id: string,
  status: ContactMessage["status"]
) {
  const supabase = createSupabaseBrowserClient();
  return supabase.from("contact_messages").update({ status }).eq("id", id);
}

export async function markContactMessageRead(id: string) {
  const supabase = createSupabaseBrowserClient();
  return supabase
    .from("contact_messages")
    .update({ status: "read" })
    .eq("id", id);
}

export async function deleteContactMessage(id: string) {
  const supabase = createSupabaseBrowserClient();
  return supabase.from("contact_messages").delete().eq("id", id);
}
