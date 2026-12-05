-- Lưu 3 nhóm ưu đãi đang hiển thị trên site vào package_edits.
-- Chạy một lần trong Supabase SQL Editor, sau 005_package_edits.sql và 006_package_edit_details.sql.
-- Chỉ ghi khi nhóm chưa có hoặc danh sách items đang trống, để không đè bản đã sửa trong admin.

insert into public.package_edits (slug, display_name, price, description, details)
values
  (
    '__promo_wifi6',
    'Wi-Fi 6',
    '',
    '',
    '{"items":[{"id":"prepaid-6","title":"Đóng trước 6 tháng","description":"Miễn phí lắp đặt · phí thu còn 200.000đ"},{"id":"prepaid-12","title":"Đóng trước 12 tháng","description":"Miễn phí lắp đặt + tặng 1 tháng · phí thu còn 100.000đ"},{"id":"wifi6","title":"Modem Wi-Fi 6","description":"Trang bị ONT Wi-Fi 6 hiện đại theo từng gói"},{"id":"fast-install-xa","title":"Lắp đặt nhanh","description":"Khảo sát và lắp đặt nhanh tại địa bàn xã / ngoại thành"},{"id":"care-24-7-xa","title":"Chăm sóc 24/7","description":"Hỗ trợ kỹ thuật mọi lúc khi phát sinh sự cố"}]}'::jsonb
  ),
  (
    '__promo_wifi7',
    'Wi-Fi 7',
    '',
    '',
    '{"items":[{"id":"no-prepaid","title":"Không đóng trước","description":"Không yêu cầu đóng trước nhiều tháng khi lắp mới"},{"id":"no-deposit","title":"Không đặt cọc","description":"Không thu tiền đặt cọc thiết bị theo chương trình"},{"id":"wifi7","title":"Modem Wi-Fi 7","description":"Trang bị Modem Wi-Fi 7 thế hệ mới · kết nối nhiều thiết bị"},{"id":"fast-install-wifi7","title":"Lắp đặt nhanh","description":"Lắp đặt toàn quốc · xử lý nhanh sau khi đăng ký"},{"id":"care-24-7-wifi7","title":"Hỗ trợ 24/7","description":"Chăm sóc kỹ thuật mọi lúc khi cần hỗ trợ"}]}'::jsonb
  ),
  (
    '__promo_business',
    'Doanh nghiệp',
    '',
    '',
    '{"items":[{"id":"vat-included","title":"Giá đã gồm VAT","description":"Đơn giá trên bảng báo giá đã bao gồm thuế VAT"},{"id":"hoa-mang","title":"Phí hòa mạng","description":"300.000đ khi lắp đặt / hòa mạng mới"},{"id":"dn-nho","title":"DN nhỏ · IP động","description":"PRO / MESHPRO — băng thông trong nước + quốc tế cam kết"},{"id":"dn-lon","title":"DN vừa & lớn · IP tĩnh","description":"VIP / F-series — IP WAN tĩnh, có gói kèm Block IP"},{"id":"care-dn","title":"Tư vấn doanh nghiệp","description":"Hotline 0978.04.0606 — khảo sát và báo giá theo nhu cầu"}]}'::jsonb
  )
on conflict (slug) do update
set
  display_name = excluded.display_name,
  details = excluded.details,
  updated_at = now()
where coalesce(jsonb_typeof(public.package_edits.details->'items'), '') <> 'array'
   or jsonb_array_length(public.package_edits.details->'items') = 0;
