import { plainDataError } from "@/lib/plain-error";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const bucket = "media";

const extensionByType: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/svg+xml": "svg",
};

export function mediaStorageError(error: { message?: string; statusCode?: string }) {
  const message = error.message ?? "";
  if (
    message.includes("Bucket not found") ||
    message.includes("does not exist") ||
    error.statusCode === "404"
  ) {
    return "Chưa lưu được ảnh. Hãy báo người phụ trách website.";
  }
  if (message.toLowerCase().includes("row-level security") || error.statusCode === "403") {
    return "Bạn chưa được phép tải ảnh. Hãy đăng nhập bằng tài khoản quản trị.";
  }
  if (/maximum allowed size|exceeded|too large|payload/i.test(message)) {
    return "Ảnh nặng quá mức cho phép. Hãy chọn ảnh nhẹ hơn.";
  }
  return plainDataError({ message }, "ảnh");
}

export function mediaPathFromPublicUrl(url: string) {
  const marker = `/storage/v1/object/public/${bucket}/`;
  const index = url.indexOf(marker);
  if (index === -1) return null;
  return decodeURIComponent(url.slice(index + marker.length).split("?")[0]);
}

export async function uploadMedia(file: File, folder: string) {
  const extension = extensionByType[file.type];
  if (!extension) {
    return { url: null, error: "Định dạng ảnh không được phép." };
  }
  const path = `${folder}/${crypto.randomUUID()}.${extension}`;
  const supabase = createSupabaseBrowserClient();
  const { error } = await supabase.storage.from(bucket).upload(path, file, {
    contentType: file.type,
    cacheControl: "3600",
    upsert: false,
  });
  if (error) return { url: null, error: mediaStorageError(error) };
  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return { url: data.publicUrl, error: null };
}

export async function deleteMediaByUrl(url: string) {
  const path = mediaPathFromPublicUrl(url);
  if (!path) return;
  const supabase = createSupabaseBrowserClient();
  await supabase.storage.from(bucket).remove([path]);
}
