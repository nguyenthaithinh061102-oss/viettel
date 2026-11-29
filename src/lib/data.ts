import type { Product, User } from "@/types";

export const products: Product[] = [
  {
    id: "1",
    name: "Viettel Fiber 100Mbps",
    description: "Internet cáp quang tốc độ cao cho hộ gia đình.",
    price: "220.000đ/tháng",
    category: "Internet",
    status: "active",
  },
  {
    id: "2",
    name: "Viettel 5G Unlimited",
    description: "Gói data 5G không giới hạn tốc độ cao.",
    price: "150.000đ/tháng",
    category: "Di động",
    status: "active",
  },
  {
    id: "3",
    name: "Cloud Server Pro",
    description: "Máy chủ đám mây cho doanh nghiệp vừa và nhỏ.",
    price: "890.000đ/tháng",
    category: "Cloud",
    status: "active",
  },
  {
    id: "4",
    name: "Camera AI Home",
    description: "Giám sát thông minh với nhận diện AI.",
    price: "1.290.000đ",
    category: "IoT",
    status: "draft",
  },
];

export const users: User[] = [
  {
    id: "1",
    name: "Nguyễn Văn A",
    email: "nguyenvana@viettel.vn",
    role: "admin",
    status: "active",
  },
  {
    id: "2",
    name: "Trần Thị B",
    email: "tranthib@viettel.vn",
    role: "editor",
    status: "active",
  },
  {
    id: "3",
    name: "Lê Văn C",
    email: "levanc@viettel.vn",
    role: "viewer",
    status: "inactive",
  },
];

export const userNav = [
  { title: "Trang chủ", href: "/" },
  { title: "Internet", href: "/internet" },
  { title: "Truyền hình", href: "/truyen-hinh" },
  { title: "Camera", href: "/camera" },
  { title: "Khu vực", href: "/khu-vuc" },
  { title: "Tin tức", href: "/tin-tuc" },
  { title: "Liên hệ", href: "/lien-he" },
];

export const adminNav = [
  { title: "Dashboard", href: "/admin" },
  { title: "Người dùng", href: "/admin/users" },
  { title: "Sản phẩm", href: "/admin/products" },
  { title: "Cài đặt", href: "/admin/settings" },
];
