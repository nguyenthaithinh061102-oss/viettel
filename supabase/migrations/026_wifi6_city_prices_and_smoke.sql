-- Năm gói Wi-Fi 6 đã có. Chỉ ghi giá nội thành, phí hòa mạng và quà cảm biến khói.
-- Chạy một lần trong SQL Editor. Không tạo mã gói mới.

update public.package_edits
set
  details = coalesce(details, '{}'::jsonb) || jsonb_build_object(
    'price_note', 'Ngoại thành 195.000đ · Nội thành 235.000đ. Giá combo truyền hình chỉ áp dụng ngoại thành.',
    'install_fee', 'Phí hòa mạng 300.000đ',
    'conditions', E'Giá ngoại thành và nội thành theo bảng đơn lẻ, đã gồm VAT\nPhí hòa mạng lắp đặt 300.000đ/thuê bao\nĐóng 12 tháng tặng 1 tháng sử dụng. Đóng 6 tháng không tặng cước\nCombo truyền hình: lựa chọn App hoặc Box theo nhu cầu, giá combo áp dụng ngoại thành'
  ),
  updated_at = now()
where slug = 'netvt01-t';

update public.package_edits
set
  details = coalesce(details, '{}'::jsonb) || jsonb_build_object(
    'price_note', 'Ngoại thành 240.000đ · Nội thành 265.000đ. Giá combo truyền hình chỉ áp dụng ngoại thành.',
    'install_fee', 'Phí hòa mạng 300.000đ',
    'features', E'Băng thông 500Mbps – 1Gbps\nThiết bị: ONT WiFi 6\nĐịa bàn: Xã (Ngoại thành)\nTặng 1 cảm biến khói · Hà Nội và TP. Hồ Chí Minh\nCombo TV Giải trí / Đẳng cấp',
    'conditions', E'Giá ngoại thành và nội thành theo bảng đơn lẻ, đã gồm VAT\nPhí hòa mạng lắp đặt 300.000đ/thuê bao\nĐóng 12 tháng tặng 1 tháng sử dụng. Đóng 6 tháng không tặng cước\nCombo truyền hình: lựa chọn App hoặc Box theo nhu cầu, giá combo áp dụng ngoại thành\nTặng cảm biến khói khi nâng cấp gói, khu vực Hà Nội và TP. Hồ Chí Minh\nBảo dưỡng cảm biến 12 tháng/lần. Bảo hành lỗi nhà sản xuất 24 tháng\nCảnh báo tại chỗ và từ xa, có ứng dụng quản lý thiết bị\nTặng bảo hiểm cháy nổ, quyền lợi đến 200 triệu đồng. Kết thúc khi ngừng Internet Viettel'
  ),
  updated_at = now()
where slug = 'netvt2-t';

update public.package_edits
set
  details = coalesce(details, '{}'::jsonb) || jsonb_build_object(
    'price_note', 'Ngoại thành 210.000đ · Nội thành 255.000đ. Giá combo truyền hình chỉ áp dụng ngoại thành.',
    'install_fee', 'Phí hòa mạng 300.000đ',
    'conditions', E'Giá ngoại thành và nội thành theo bảng đơn lẻ, đã gồm VAT\nPhí hòa mạng lắp đặt 300.000đ/thuê bao\nĐóng 12 tháng tặng 1 tháng sử dụng. Đóng 6 tháng không tặng cước\nCombo truyền hình: lựa chọn App hoặc Box theo nhu cầu, giá combo áp dụng ngoại thành'
  ),
  updated_at = now()
where slug = 'meshvt1-t';

update public.package_edits
set
  details = coalesce(details, '{}'::jsonb) || jsonb_build_object(
    'price_note', 'Ngoại thành 245.000đ · Nội thành 289.000đ. Giá combo truyền hình chỉ áp dụng ngoại thành.',
    'install_fee', 'Phí hòa mạng 300.000đ',
    'features', E'Băng thông 500Mbps – 1Gbps\nONT WiFi 6 + 2 Mesh\nĐịa bàn: Xã (Ngoại thành)\nTặng 2 cảm biến khói · Hà Nội và TP. Hồ Chí Minh\nPhủ sóng đồng đều hơn',
    'conditions', E'Giá ngoại thành và nội thành theo bảng đơn lẻ, đã gồm VAT\nPhí hòa mạng lắp đặt 300.000đ/thuê bao\nĐóng 12 tháng tặng 1 tháng sử dụng. Đóng 6 tháng không tặng cước\nCombo truyền hình: lựa chọn App hoặc Box theo nhu cầu, giá combo áp dụng ngoại thành\nTặng cảm biến khói khi nâng cấp gói, khu vực Hà Nội và TP. Hồ Chí Minh\nBảo dưỡng cảm biến 12 tháng/lần. Bảo hành lỗi nhà sản xuất 24 tháng\nCảnh báo tại chỗ và từ xa, có ứng dụng quản lý thiết bị\nTặng bảo hiểm cháy nổ, quyền lợi đến 200 triệu đồng. Kết thúc khi ngừng Internet Viettel'
  ),
  updated_at = now()
where slug = 'meshvt2-t';

update public.package_edits
set
  details = coalesce(details, '{}'::jsonb) || jsonb_build_object(
    'price_note', 'Ngoại thành 299.000đ · Nội thành 359.000đ. Giá combo truyền hình chỉ áp dụng ngoại thành.',
    'install_fee', 'Phí hòa mạng 300.000đ',
    'features', E'Băng thông 500Mbps – 1Gbps\nONT WiFi 6 + 3 Mesh\nĐịa bàn: Xã (Ngoại thành)\nTặng 4 cảm biến khói · Hà Nội và TP. Hồ Chí Minh\nTối ưu nhà rộng / nhiều tầng',
    'conditions', E'Giá ngoại thành và nội thành theo bảng đơn lẻ, đã gồm VAT\nPhí hòa mạng lắp đặt 300.000đ/thuê bao\nĐóng 12 tháng tặng 1 tháng sử dụng. Đóng 6 tháng không tặng cước\nCombo truyền hình: lựa chọn App hoặc Box theo nhu cầu, giá combo áp dụng ngoại thành\nTặng cảm biến khói khi nâng cấp gói, khu vực Hà Nội và TP. Hồ Chí Minh\nBảo dưỡng cảm biến 12 tháng/lần. Bảo hành lỗi nhà sản xuất 24 tháng\nCảnh báo tại chỗ và từ xa, có ứng dụng quản lý thiết bị\nTặng bảo hiểm cháy nổ, quyền lợi đến 200 triệu đồng. Kết thúc khi ngừng Internet Viettel'
  ),
  updated_at = now()
where slug = 'meshvt3-t';

insert into public.package_edits (slug, display_name, price, description, details, source)
values (
  '__promo_smoke',
  'Cảm biến khói',
  '',
  '',
  jsonb_build_object(
    'items', jsonb_build_array(
      jsonb_build_object(
        'id', 'goi-ap-dung',
        'title', 'Áp dụng NETVT2, MESHVT2, MESHVT3',
        'description', 'Khách nâng cấp được tặng cảm biến khói. NETVT2 tặng 1, MESHVT2 tặng 2, MESHVT3 tặng 4. Khu vực Hà Nội và TP. Hồ Chí Minh.'
      ),
      jsonb_build_object(
        'id', 'dong-truoc-12',
        'title', 'Đóng trước 12 tháng',
        'description', 'Tặng 1 tháng sử dụng. Đóng 6 tháng không tặng cước. Phí hòa mạng 300.000đ/thuê bao. Giá đã gồm VAT.'
      ),
      jsonb_build_object(
        'id', 'bao-hanh',
        'title', 'Bảo hành và bảo dưỡng',
        'description', 'Bảo dưỡng 12 tháng/lần. Bảo hành lỗi nhà sản xuất 24 tháng. Cảnh báo tại chỗ và từ xa.'
      ),
      jsonb_build_object(
        'id', 'bao-hiem',
        'title', 'Bảo hiểm cháy nổ',
        'description', 'Tặng bảo hiểm cháy nổ, quyền lợi đến 200 triệu đồng. Kết thúc khi ngừng Internet Viettel.'
      )
    )
  ),
  'uu-dai'
)
on conflict (slug) do update
set
  display_name = excluded.display_name,
  details = coalesce(public.package_edits.details, '{}'::jsonb) || excluded.details,
  source = 'uu-dai',
  updated_at = now();

select
  slug,
  details->>'price_note' as price_note,
  details->>'install_fee' as install_fee,
  details->>'features' as features
from public.package_edits
where slug in ('netvt01-t', 'netvt2-t', 'meshvt1-t', 'meshvt2-t', 'meshvt3-t', '__promo_smoke')
order by slug;
