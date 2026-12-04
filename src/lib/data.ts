import { demoTimestamps } from "@/lib/admin-timestamps";
import type {
  AdminType,
  AdminTypeDomain,
  Lead,
  Product,
  User,
} from "@/types";

export const products: Product[] = [
  {
    id: "1",
    name: "Viettel Fiber 100Mbps",
    description: "Internet cáp quang tốc độ cao cho hộ gia đình.",
    price: "220.000đ/tháng",
    category: "Internet",
    status: "dang-ban",
    imageUrl: "/seed/wifi6-modem.jpg",
    createdAt: "2026-01-05",
    updatedAt: "2026-03-01",
  },
  {
    id: "2",
    name: "Viettel 5G Unlimited",
    description: "Gói data 5G không giới hạn tốc độ cao.",
    price: "150.000đ/tháng",
    category: "Di động",
    status: "dang-ban",
    imageUrl: "/seed/wifi7-modem.jpg",
    createdAt: "2026-01-12",
    updatedAt: "2026-02-20",
  },
  {
    id: "3",
    name: "Cloud Server Pro",
    description: "Máy chủ đám mây cho doanh nghiệp vừa và nhỏ.",
    price: "890.000đ/tháng",
    category: "Đám mây",
    status: "dang-ban",
    imageUrl: "/seed/business-router.jpg",
    createdAt: "2026-01-18",
    updatedAt: "2026-03-05",
  },
  {
    id: "4",
    name: "Camera AI Home",
    description: "Giám sát thông minh với nhận diện AI.",
    price: "1.290.000đ",
    category: "IoT",
    status: "nhap",
    imageUrl: "/seed/camera-indoor.jpg",
    createdAt: "2026-02-02",
    updatedAt: "2026-02-28",
  },
];

export const users: User[] = [
  {
    id: "1",
    name: "Nguyễn Văn A",
    email: "nguyenvana@viettel.vn",
    role: "quan-tri-vien",
    status: "hoat-dong",
    createdAt: "2025-11-01",
    updatedAt: "2026-03-01",
  },
  {
    id: "2",
    name: "Trần Thị B",
    email: "tranthib@viettel.vn",
    role: "bien-tap-vien",
    status: "hoat-dong",
    createdAt: "2025-12-10",
    updatedAt: "2026-02-15",
  },
  {
    id: "3",
    name: "Lê Văn C",
    email: "levanc@viettel.vn",
    role: "nguoi-xem",
    status: "tam-khoa",
    createdAt: "2026-01-08",
    updatedAt: "2026-02-22",
  },
  {
    id: "4",
    name: "Phạm Minh D",
    email: "phamminhd@viettel.vn",
    role: "bien-tap-vien",
    status: "tam-khoa",
    createdAt: "2026-01-20",
    updatedAt: "2026-03-04",
  },
  {
    id: "5",
    name: "Hoàng Thu E",
    email: "hoangthue@viettel.vn",
    role: "nguoi-xem",
    status: "hoat-dong",
    createdAt: "2026-02-05",
    updatedAt: "2026-02-05",
  },
];

export const leads: Lead[] = [
  {
    id: "1",
    name: "Nguyễn Thị Hoa",
    phone: "0901 234 567",
    email: "hoa.nguyen@email.com",
    packageName: "GIGA1 — 1 Gbps",
    areaName: "Quận 1",
    note: "Muốn lắp trong tuần này.",
    submittedAt: "2026-03-10",
    status: "moi",
    createdAt: "2026-03-10",
    updatedAt: "2026-03-10",
  },
  {
    id: "2",
    name: "Trần Văn Nam",
    phone: "0912 345 678",
    email: "nam.tran@email.com",
    packageName: "NETVT01_T — 300 Mbps",
    areaName: "Hóc Môn",
    note: "Nhà ngoại thành, hỏi ưu đãi đóng trước 6 tháng.",
    submittedAt: "2026-03-09",
    status: "da-lien-he",
    createdAt: "2026-03-09",
    updatedAt: "2026-03-11",
  },
  {
    id: "3",
    name: "Lê Minh Tuấn",
    phone: "0987 654 321",
    email: "",
    packageName: "Camera 2 mắt + Cloud",
    areaName: "Thủ Đức",
    note: "Cần tư vấn camera cửa hàng.",
    submittedAt: "2026-03-08",
    status: "moi",
    createdAt: "2026-03-08",
    updatedAt: "2026-03-08",
  },
  {
    id: "4",
    name: "Phạm Thị Lan",
    phone: "0933 111 222",
    email: "lan.pham@email.com",
    packageName: "Combo Internet + TV",
    areaName: "Bình Thạnh",
    note: "",
    submittedAt: "2026-03-07",
    status: "da-lien-he",
    createdAt: "2026-03-07",
    updatedAt: "2026-03-09",
  },
  {
    id: "5",
    name: "Đỗ Quốc Huy",
    phone: "0979 243 365",
    email: "huy.do@congty.vn",
    packageName: "PRO1 — Doanh nghiệp",
    areaName: "Quận 7",
    note: "Văn phòng 15 máy, cần IP động.",
    submittedAt: "2026-03-06",
    status: "moi",
    createdAt: "2026-03-06",
    updatedAt: "2026-03-06",
  },
];

export const adminTypeDomainLabel: Record<AdminTypeDomain, string> = {
  "product-category": "Sản phẩm · danh mục",
  "product-status": "Sản phẩm · trạng thái",
  "package-category": "Gói cước · danh mục",
  "post-category": "Bài viết · danh mục",
  "promo-group": "Ưu đãi · nhóm",
  "lead-status": "Khách đăng ký · trạng thái",
  "user-role": "Người dùng · vai trò",
  "user-status": "Người dùng · trạng thái",
};

const adminTypeSeed: Omit<AdminType, "createdAt" | "updatedAt">[] = [
  { id: "pc-1", domain: "product-category", value: "Internet", label: "Internet", active: true },
  { id: "pc-2", domain: "product-category", value: "Di động", label: "Di động", active: true },
  { id: "pc-3", domain: "product-category", value: "Đám mây", label: "Đám mây", active: true },
  { id: "pc-4", domain: "product-category", value: "IoT", label: "IoT", active: true },
  { id: "pc-5", domain: "product-category", value: "Camera", label: "Camera", active: true },
  { id: "ps-1", domain: "product-status", value: "dang-ban", label: "Đang bán", active: true },
  { id: "ps-2", domain: "product-status", value: "nhap", label: "Nháp", active: true },
  { id: "ps-3", domain: "product-status", value: "luu-tru", label: "Lưu trữ", active: true },
  { id: "pk-1", domain: "package-category", value: "internet", label: "Internet", active: true },
  { id: "pk-2", domain: "package-category", value: "truyen-hinh", label: "Truyền hình", active: true },
  { id: "pk-3", domain: "package-category", value: "camera", label: "Camera", active: true },
  { id: "po-2", domain: "post-category", value: "huong-dan", label: "Hướng dẫn", active: true },
  { id: "po-3", domain: "post-category", value: "uu-dai", label: "Ưu đãi", active: true },
  { id: "pr-1", domain: "promo-group", value: "wifi-6", label: "Wi-Fi 6", active: true },
  { id: "pr-2", domain: "promo-group", value: "wifi-7", label: "Wi-Fi 7", active: true },
  { id: "pr-3", domain: "promo-group", value: "doanh-nghiep", label: "Doanh nghiệp", active: true },
  { id: "pr-4", domain: "promo-group", value: "truyen-hinh", label: "Truyền hình", active: true },
  { id: "pr-5", domain: "promo-group", value: "camera", label: "Camera", active: true },
  { id: "pr-6", domain: "promo-group", value: "cam-bien-khoi", label: "Cảm biến khói", active: true },
  { id: "ls-1", domain: "lead-status", value: "moi", label: "Mới", active: true },
  { id: "ls-2", domain: "lead-status", value: "da-lien-he", label: "Đã tư vấn", active: true },
  { id: "ur-1", domain: "user-role", value: "quan-tri-vien", label: "Quản trị viên (xem và chỉnh sửa)", active: true },
  { id: "ur-2", domain: "user-role", value: "quan-tri-xem", label: "Quản trị viên (chỉ xem)", active: true },
  { id: "ur-3", domain: "user-role", value: "nguoi-xem", label: "Người xem", active: true },
  { id: "us-1", domain: "user-status", value: "hoat-dong", label: "Hoạt động", active: true },
  { id: "us-2", domain: "user-status", value: "tam-khoa", label: "Tạm khóa", active: true },
];

export const adminTypes: AdminType[] = adminTypeSeed.map((item, index) => ({
  ...item,
  ...demoTimestamps(item.id, index),
}));

export function getAdminTypesByDomain(
  domain: AdminTypeDomain,
  options?: { includeInactive?: boolean }
) {
  return adminTypes.filter(
    (item) =>
      item.domain === domain &&
      (options?.includeInactive ? true : item.active)
  );
}

export function getAdminTypeOptions(
  domain: AdminTypeDomain,
  options?: { includeInactive?: boolean; allLabel?: string }
) {
  const items = getAdminTypesByDomain(domain, options).map((item) => ({
    value: item.value,
    label: item.label,
  }));
  if (options?.allLabel) {
    return [{ value: "all", label: options.allLabel }, ...items];
  }
  return items;
}

/** Main product lines — highest nav weight */
export const primaryNav = [
  { title: "Trang chủ", href: "/" },
  { title: "Internet", href: "/internet" },
  { title: "Truyền hình", href: "/truyen-hinh" },
  { title: "Camera", href: "/camera" },
];

/** Support / conversion — quieter than services */
export const supportNav = [
  { title: "Khu vực", href: "/khu-vuc" },
  { title: "Tin tức", href: "/tin-tuc" },
  { title: "Liên hệ", href: "/lien-he" },
];

export const serviceNav = primaryNav.filter((item) => item.href !== "/");

export const userNav = [...primaryNav, ...supportNav];

export const adminNav = [
  { title: "Tổng quan", href: "/admin" },
  { title: "Người dùng", href: "/admin/users" },
  { title: "Khách đăng ký", href: "/admin/leads" },
  { title: "Danh mục SP", href: "/admin/products" },
  { title: "Gói cước", href: "/admin/packages" },
  { title: "Ưu đãi", href: "/admin/promos" },
  { title: "Bài viết", href: "/admin/posts" },
  { title: "Cài đặt", href: "/admin/settings" },
];
