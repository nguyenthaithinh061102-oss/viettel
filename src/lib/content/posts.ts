import { getPostImageUrl } from "@/lib/content/promo-images";
import type { Post } from "@/lib/content/types";

export const posts: Post[] = [
  {
    slug: "chon-goi-fiber-phu-hop",
    title: "Cách chọn gói Fiber phù hợp cho gia đình",
    excerpt:
      "Nên chọn 100, 200 hay 500Mbps? Gợi ý theo số người và thiết bị trong nhà.",
    category: "tu-van",
    date: "2026-03-01",
    imageUrl: getPostImageUrl("chon-goi-fiber-phu-hop"),
    body: [
      "Số thiết bị kết nối đồng thời là yếu tố quyết định băng thông cần thiết. Mỗi điện thoại hoặc TV thông minh thường cần 10–25Mbps khi xem Full HD.",
      "Gia đình 2–3 người thường đủ với Fiber 100–200Mbps. Từ 4 người trở lên hoặc có họp online thường xuyên, nên cân nhắc 200–500Mbps.",
      "Nếu làm việc thiết kế, upload file lớn hoặc livestream, gói 500Mbps–1Gbps sẽ ổn định hơn về lâu dài.",
    ],
  },
  {
    slug: "huong-dan-doi-mat-khau-wifi",
    title: "Hướng dẫn đổi mật khẩu Wi‑Fi modem Viettel",
    excerpt:
      "Các bước đổi mật khẩu Wi‑Fi an toàn trên ứng dụng hoặc giao diện modem.",
    category: "huong-dan",
    date: "2026-02-18",
    imageUrl: getPostImageUrl("huong-dan-doi-mat-khau-wifi"),
    body: [
      "Kết nối thiết bị vào mạng Wi‑Fi hiện tại hoặc dùng cáp LAN vào modem.",
      "Đăng nhập giao diện quản trị modem (thường là 192.168.1.1) bằng tài khoản kỹ thuật viên cung cấp khi lắp đặt.",
      "Vào mục Wireless / Wi‑Fi, đổi mật khẩu WPA2 và lưu cấu hình. Khởi động lại modem nếu được yêu cầu.",
    ],
  },
  {
    slug: "uu-dai-thang-3",
    title: "Ưu đãi lắp mới tháng 3: miễn phí lắp đặt + tặng tháng cước",
    excerpt:
      "Tổng hợp chương trình khuyến mãi Internet và Camera dành cho khách hàng mới.",
    category: "uu-dai",
    date: "2026-03-05",
    imageUrl: getPostImageUrl("uu-dai-thang-3"),
    body: [
      "Khách hàng đăng ký Fiber mới trong tháng được miễn phí lắp đặt tiêu chuẩn và tặng 1 tháng cước khi đóng trước 6 tháng.",
      "Combo Internet + Truyền hình Gia đình giảm thêm 15% trên tổng gói trong 3 tháng đầu.",
      "Gói Camera Cloud 2 mắt tặng 1 tháng lưu trữ Cloud. Liên hệ để kiểm tra điều kiện khu vực.",
    ],
  },
  {
    slug: "uu-dai-wifi6-dong-truoc",
    title: "Wi‑Fi 6 xã/ngoại thành: đóng trước 6–12 tháng được gì?",
    excerpt:
      "Miễn phí lắp đặt, giảm phí thu còn 100.000–200.000đ và tặng tháng cước khi đóng trước.",
    category: "uu-dai",
    date: "2026-02-28",
    imageUrl: getPostImageUrl("uu-dai-wifi6-dong-truoc"),
    body: [
      "Gói NETVT / MESHVT khu vực xã / ngoại thành áp dụng ưu đãi khi đóng trước 6 hoặc 12 tháng.",
      "Đóng trước 6 tháng: miễn phí lắp đặt, phí thu còn 200.000đ. Đóng trước 12 tháng: miễn phí lắp + tặng 1 tháng, phí thu còn 100.000đ.",
      "Liên hệ hotline để kiểm tra địa bàn còn chương trình và đặt lịch khảo sát.",
    ],
  },
  {
    slug: "uu-dai-combo-internet-tv",
    title: "Combo Internet + Truyền hình: tiết kiệm hơn đăng ký rời",
    excerpt:
      "Gói combo Fiber kèm TV360 giúp giảm tổng chi phí hàng tháng cho gia đình.",
    category: "uu-dai",
    date: "2026-02-12",
    imageUrl: getPostImageUrl("uu-dai-combo-internet-tv"),
    body: [
      "Combo Internet + Truyền hình thường rẻ hơn khi đăng ký hai dịch vụ riêng lẻ trong cùng hợp đồng.",
      "Phù hợp hộ gia đình xem phim, thể thao và cần Wi‑Fi ổn định cho nhiều thiết bị.",
      "Nhân viên sẽ tư vấn gói App hoặc Box TV360 tùy TV và nhu cầu xem lại.",
    ],
  },
  {
    slug: "camera-cloud-la-gi",
    title: "Camera Cloud là gì và khi nào nên dùng?",
    excerpt:
      "So sánh lưu cục bộ và Cloud: chi phí, an toàn dữ liệu và trải nghiệm xem lại.",
    category: "tu-van",
    date: "2026-01-22",
    imageUrl: getPostImageUrl("camera-cloud-la-gi"),
    body: [
      "Camera Cloud lưu hình ảnh lên máy chủ, giúp xem lại khi máy tính hoặc thẻ nhớ tại nhà bị hỏng hoặc bị lấy mất.",
      "Phù hợp hộ gia đình muốn theo dõi từ xa bằng điện thoại, nhận cảnh báo chuyển động.",
      "Nên chọn số ngày lưu trữ (7/15/30) theo mức độ quan trọng của khu vực giám sát.",
    ],
  },
];
