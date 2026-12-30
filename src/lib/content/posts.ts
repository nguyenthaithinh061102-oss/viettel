import { getPostImageUrl } from "@/lib/content/promo-images";
import type { Post } from "@/lib/content/types";

export const posts: Post[] = [
  {
    slug: "chon-goi-fiber-phu-hop",
    title: "Cách chọn gói Fiber phù hợp cho gia đình",
    excerpt:
      "Nên chọn 100, 200 hay 500Mbps? Gợi ý theo số người và thiết bị trong nhà.",
    category: "tin-tuc-viettel",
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
    category: "tin-tuc-viettel",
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
    title: "[Đã kết thúc] Ưu đãi lắp mới tháng 3/2026",
    excerpt:
      "Chương trình tháng 3/2026 đã hết hạn. Bài viết giữ lại để tham khảo lịch sử; vui lòng hỏi tư vấn viên về ưu đãi hiện tại.",
    category: "khuyen-mai-viettel-toan-quoc",
    date: "2026-03-05",
    imageUrl: getPostImageUrl("uu-dai-thang-3"),
    body: [
      "Chương trình ưu đãi lắp mới tháng 3/2026 đã kết thúc và không còn áp dụng.",
      "Điều kiện cũ (tham khảo): miễn phí lắp đặt tiêu chuẩn khi đóng trước theo chương trình; chi phí phát sinh (dây, phụ kiện, hạ tầng) vẫn có thể phát sinh sau khảo sát và được báo trước khi thi công.",
      "Để biết ưu đãi đang áp dụng tại địa bàn của bạn, liên hệ số tư vấn viên trên website.",
    ],
  },
  {
    slug: "uu-dai-wifi6-dong-truoc",
    title: "Wi‑Fi 6 xã/ngoại thành: đóng trước 6–12 tháng được gì?",
    excerpt:
      "Khi còn chương trình: miễn phí lắp tiêu chuẩn, giảm phí thu và có thể tặng tháng cước - xác nhận với tư vấn viên.",
    category: "khuyen-mai-viettel-toan-quoc",
    date: "2026-02-28",
    imageUrl: getPostImageUrl("uu-dai-wifi6-dong-truoc"),
    body: [
      "Gói NETVT / MESHVT khu vực xã / ngoại thành có thể áp dụng ưu đãi khi đóng trước 6 hoặc 12 tháng, tùy thời điểm và địa bàn.",
      "Ví dụ điều kiện thường gặp: đóng trước 6 tháng - miễn phí lắp tiêu chuẩn, phí thu còn khoảng 200.000đ; đóng trước 12 tháng - miễn phí lắp tiêu chuẩn + tặng 1 tháng, phí thu còn khoảng 100.000đ. Chi phí phát sinh sau khảo sát được báo trước khi thi công.",
      "Liên hệ số tư vấn viên để kiểm tra địa bàn còn chương trình và đặt lịch khảo sát.",
    ],
  },
  {
    slug: "uu-dai-combo-internet-tv",
    title: "Combo Internet + Truyền hình: khi nào nên đăng ký chung?",
    excerpt:
      "Đăng ký Fiber kèm TV360 trên cùng hợp đồng có thể tối ưu chi phí - nên so giá từng thời điểm với tư vấn viên.",
    category: "khuyen-mai-viettel-toan-quoc",
    date: "2026-02-12",
    imageUrl: getPostImageUrl("uu-dai-combo-internet-tv"),
    body: [
      "Nhiều thời điểm, combo Internet + Truyền hình trên cùng hợp đồng có tổng chi phí tháng thấp hơn khi tách hai dịch vụ - mức chênh lệch phụ thuộc bảng giá và ưu đãi lúc đăng ký. Nên yêu cầu bảng so sánh cụ thể trước khi chốt.",
      "Phù hợp hộ gia đình xem phim, thể thao và cần Wi‑Fi ổn định cho nhiều thiết bị.",
      "Nhân viên sẽ tư vấn gói App hoặc Box TV360 tùy TV và nhu cầu xem lại.",
    ],
  },
  {
    slug: "camera-cloud-la-gi",
    title: "Camera Cloud là gì và khi nào nên dùng?",
    excerpt:
      "So sánh lưu cục bộ và Cloud: chi phí, an toàn dữ liệu và trải nghiệm xem lại.",
    category: "tin-tuc-viettel",
    date: "2026-01-22",
    imageUrl: getPostImageUrl("camera-cloud-la-gi"),
    body: [
      "Camera Cloud lưu hình ảnh lên máy chủ, giúp xem lại khi máy tính hoặc thẻ nhớ tại nhà bị hỏng hoặc bị lấy mất.",
      "Phù hợp hộ gia đình muốn theo dõi từ xa bằng điện thoại, nhận cảnh báo chuyển động.",
      "Nên chọn số ngày lưu trữ (7/15/30) theo mức độ quan trọng của khu vực giám sát.",
    ],
  },
];
