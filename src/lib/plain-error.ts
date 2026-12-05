type DataError = { code?: string; message?: string } | null | undefined;

function looksTechnical(message: string) {
  return /relation |column |syntax|violates|pgrst|supabase|sql|jwt|schema|row-level|duplicate key|undefined|stack|editor|markdown|failed to fetch|permission denied|invalid input/i.test(
    message
  );
}

/** Lời lỗi cho người quản trị, không hiện câu SQL hay tên bảng. */
export function plainDataError(error: DataError, subject: string) {
  const message = error?.message ?? "";
  const code = error?.code ?? "";
  const lower = message.toLowerCase();

  if (lower.includes("jwt") || lower.includes("session expired")) {
    return "Phiên đăng nhập đã hết. Hãy đăng nhập lại.";
  }

  if (
    code === "42501" ||
    code === "PGRST301" ||
    lower.includes("row-level security") ||
    lower.includes("permission denied")
  ) {
    return `Bạn chưa được phép thay đổi ${subject}. Hãy đăng nhập bằng tài khoản được cấp quyền.`;
  }

  if (
    code === "PGRST205" ||
    code === "42P01" ||
    code === "42703" ||
    code === "PGRST204" ||
    code === "42883" ||
    lower.includes("does not exist") ||
    lower.includes("schema cache")
  ) {
    return `Mục ${subject} chưa sẵn sàng. Hãy báo người phụ trách website.`;
  }

  if (
    lower.includes("failed to fetch") ||
    lower.includes("network") ||
    lower.includes("fetch")
  ) {
    return "Không kết nối được. Kiểm tra mạng rồi thử lại.";
  }

  if (code === "23505" || lower.includes("duplicate")) {
    return `${subject.charAt(0).toUpperCase()}${subject.slice(1)} này đã có. Hãy dùng tên khác.`;
  }

  if (message && !looksTechnical(message) && !/^[A-Za-z0-9_ .:/-]+$/.test(message)) {
    return message;
  }

  return `Chưa xử lý được ${subject}. Hãy thử lại hoặc báo người phụ trách website.`;
}
