export function getAuthErrorMessage(error: unknown, fallback: string) {
  if (!error || typeof error !== "object") {
    return fallback;
  }

  const message =
    "message" in error && typeof error.message === "string"
      ? error.message
      : fallback;

  const normalized = message.toLowerCase();

  if (normalized.includes("invalid login credentials")) {
    return "Email hoặc mật khẩu không đúng.";
  }

  if (normalized.includes("email not confirmed")) {
    return "Email chưa được xác nhận. Vui lòng kiểm tra hộp thư.";
  }

  if (normalized.includes("user already registered")) {
    return "Email này đã được đăng ký.";
  }

  if (normalized.includes("password should be at least")) {
    return "Mật khẩu phải có ít nhất 6 ký tự.";
  }

  if (
    normalized.includes("expired") ||
    (normalized.includes("invalid") && normalized.includes("token"))
  ) {
    return "Liên kết đã hết hạn hoặc không hợp lệ. Vui lòng thử lại.";
  }

  if (normalized.includes("pkce") || normalized.includes("code verifier")) {
    return "Liên kết không mở được. Hãy mở lại email trên đúng trình duyệt vừa dùng để đăng ký hoặc quên mật khẩu.";
  }

  if (
    normalized.includes("rate limit") ||
    normalized.includes("email rate limit exceeded")
  ) {
    return "Đã gửi quá nhiều email. Đợi vài phút rồi thử lại.";
  }

  if (/supabase|sql|jwt|pgrst|schema|relation |column /i.test(message)) {
    return fallback;
  }

  return fallback;
}

export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

/** Chấp nhận SĐT VN: 0xxxxxxxxx hoặc +84... */
export function isValidPhone(phone: string) {
  const normalized = phone.replace(/[\s\-().]/g, "");
  return /^(0\d{9}|\+84\d{9})$/.test(normalized);
}

export function normalizePhone(phone: string) {
  return phone.replace(/[\s\-().]/g, "");
}
