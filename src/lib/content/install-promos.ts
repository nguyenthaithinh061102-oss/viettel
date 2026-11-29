import type { InstallPromo } from "@/lib/content/types";

/** Ưu đãi lắp đặt — bảng giá Wi-Fi 6 khu vực xã / ngoại thành */
export const wifi6InstallPromos: InstallPromo[] = [
  {
    id: "prepaid-6",
    title: "Đóng trước 6 tháng",
    description: "Miễn phí lắp đặt · phí thu còn 200.000đ",
  },
  {
    id: "prepaid-12",
    title: "Đóng trước 12 tháng",
    description: "Miễn phí lắp đặt + tặng 1 tháng · phí thu còn 100.000đ",
  },
  {
    id: "wifi6",
    title: "Modem Wi-Fi 6",
    description: "Trang bị ONT Wi-Fi 6 hiện đại theo từng gói",
  },
  {
    id: "fast-install-xa",
    title: "Lắp đặt nhanh",
    description: "Khảo sát và lắp đặt nhanh tại địa bàn xã / ngoại thành",
  },
  {
    id: "care-24-7-xa",
    title: "Chăm sóc 24/7",
    description: "Hỗ trợ kỹ thuật mọi lúc khi phát sinh sự cố",
  },
];

/** Ưu đãi / điểm nổi bật — gói Modem Wi-Fi 7 (không đóng trước) */
export const wifi7InstallPromos: InstallPromo[] = [
  {
    id: "no-prepaid",
    title: "Không đóng trước",
    description: "Không yêu cầu đóng trước nhiều tháng khi lắp mới",
  },
  {
    id: "no-deposit",
    title: "Không đặt cọc",
    description: "Không thu tiền đặt cọc thiết bị theo chương trình",
  },
  {
    id: "wifi7",
    title: "Modem Wi-Fi 7",
    description: "Trang bị Modem Wi-Fi 7 thế hệ mới · kết nối nhiều thiết bị",
  },
  {
    id: "fast-install-wifi7",
    title: "Lắp đặt nhanh",
    description: "Lắp đặt toàn quốc · xử lý nhanh sau khi đăng ký",
  },
  {
    id: "care-24-7-wifi7",
    title: "Hỗ trợ 24/7",
    description: "Chăm sóc kỹ thuật mọi lúc khi cần hỗ trợ",
  },
];

/** Ghi chú bảng báo giá FTTH doanh nghiệp (TP.HCM) */
export const businessInstallPromos: InstallPromo[] = [
  {
    id: "vat-included",
    title: "Giá đã gồm VAT",
    description: "Đơn giá trên bảng báo giá đã bao gồm thuế VAT",
  },
  {
    id: "hoa-mang",
    title: "Phí hòa mạng",
    description: "300.000đ khi lắp đặt / hòa mạng mới",
  },
  {
    id: "dn-nho",
    title: "DN nhỏ · IP động",
    description: "PRO / MESHPRO — băng thông trong nước + quốc tế cam kết",
  },
  {
    id: "dn-lon",
    title: "DN vừa & lớn · IP tĩnh",
    description: "VIP / F-series — IP WAN tĩnh, có gói kèm Block IP",
  },
  {
    id: "care-dn",
    title: "Tư vấn doanh nghiệp",
    description: "Hotline 0978.04.0606 — khảo sát và báo giá theo nhu cầu",
  },
];

/** Mặc định = Wi-Fi 6 (tương thích import cũ) */
export const installPromos = wifi6InstallPromos;
