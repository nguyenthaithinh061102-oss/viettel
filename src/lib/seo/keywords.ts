/**
 * Keyword map - một primary keyword / URL (tránh cannibalization).
 * Intent: transactional / commercial / informational / local.
 */
export const keywordMap = {
  home: {
    path: "/",
    primary: "lắp mạng Viettel",
    secondary: [
      "tư vấn Internet Viettel",
      "lắp truyền hình Viettel",
      "lắp camera Viettel",
    ],
    intent: "transactional",
    schema: ["LocalBusiness", "WebSite"],
  },
  internet: {
    path: "/internet",
    primary: "bảng giá Internet Viettel",
    secondary: [
      "gói Wi-Fi 7 Viettel",
      "NETVT MESHVT xã ngoại thành",
      "Internet doanh nghiệp Viettel",
    ],
    intent: "commercial",
    schema: ["Service", "FAQPage"],
  },
  tv: {
    path: "/truyen-hinh",
    primary: "gói truyền hình Viettel",
    secondary: ["combo Internet truyền hình", "TV Box Viettel"],
    intent: "commercial",
    schema: ["Service"],
  },
  camera: {
    path: "/camera",
    primary: "Lắp camera Viettel",
    secondary: [
      "camera Cloud Viettel",
      "camera giám sát gia đình",
      "lắp camera TP.HCM",
    ],
    intent: "commercial",
    schema: ["Service"],
  },
  areas: {
    path: "/khu-vuc",
    primary: "lắp mạng Viettel toàn quốc",
    secondary: [
      "kiểm tra phủ sóng Viettel Fiber",
      "khảo sát lắp đặt tận nơi",
    ],
    intent: "local",
    schema: ["CollectionPage"],
  },
  contact: {
    path: "/lien-he",
    primary: "đăng ký lắp mạng Viettel",
    secondary: [
      "số tư vấn viên Viettel 0979.243.365",
      "liên hệ lắp Internet",
    ],
    intent: "transactional",
    schema: ["ContactPage", "LocalBusiness"],
  },
  news: {
    path: "/tin-tuc",
    primary: "tin tức Viettel lắp đặt",
    secondary: ["hướng dẫn Wi-Fi Viettel", "ưu đãi lắp mới"],
    intent: "informational",
    schema: ["CollectionPage", "FAQPage"],
  },
  ai: {
    path: "/ai",
    primary: "thông tin dịch vụ Viettel địa bàn",
    secondary: ["bảng giá Fiber Viettel", "hotline lắp mạng"],
    intent: "informational",
    schema: ["WebPage"],
  },
} as const;
