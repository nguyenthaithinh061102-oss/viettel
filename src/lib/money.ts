/** Giá hiển thị cho khách: số tiền, kèm đơn vị hoặc chu kỳ, hoặc lời “liên hệ”. */
export function isAcceptablePrice(value: string) {
  const text = value.trim();
  if (!text) return false;
  if (/liên\s*hệ/i.test(text)) return true;
  const digits = text
    .replace(/[.\s,]/g, "")
    .replace(/đồng/gi, "")
    .replace(/vnđ/gi, "")
    .replace(/vnd/gi, "")
    .replace(/tháng/gi, "")
    .replace(/[đ/]/g, "");
  if (!/^\d+$/.test(digits)) return false;
  return Number(digits) > 0;
}

export function formatPublicPrice(value: string) {
  const text = value.trim();
  if (!isAcceptablePrice(text)) return "Liên hệ tư vấn";
  if (/liên\s*hệ/i.test(text)) return "Liên hệ tư vấn";
  if (/(đồng|vnd|vnđ|đ|tháng)/i.test(text)) return text;
  const digits = text.replace(/[^\d]/g, "");
  return `${Number(digits).toLocaleString("vi-VN")} đồng`;
}

export function formatAdminPrice(value: string) {
  if (!value.trim()) return "Chưa có giá";
  if (!isAcceptablePrice(value)) return "Giá chưa đúng, hãy sửa";
  return formatPublicPrice(value);
}

export const priceErrorText =
  "Giá phải có số tiền. Có thể ghi đồng, đ, VND hoặc /tháng. Ví dụ: 265.000đ/tháng. Chưa có giá thì ghi Liên hệ tư vấn.";
