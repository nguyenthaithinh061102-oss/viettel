-- Dữ liệu trích từ ảnh bảng giá và tờ rơi.
-- Không tạo camera bán lẻ vì ảnh không có mã và giá.
-- Không tạo gói cảm biến khói riêng: giá trùng NetVT2 / MeshVT2 / MeshVT3.
-- Không đổi mã MESHPRO1 thứ hai thành tên mới. Đánh dấu cần xác minh.
-- Chạy sau 022_show_all_package_edits.sql.

insert into public.package_edits (slug, display_name, price, description, details, source)
values
  (
    'tv360-co-ban-app',
    'TV360 cơ bản · App',
    '30.000đ/tháng',
    'Gói truyền hình cơ bản xem trên ứng dụng TV360. Giá lấy từ ảnh quảng cáo, cần xác minh còn hiệu lực.',
    jsonb_build_object(
      'category', 'tv',
      'code', 'TV360 Cơ bản App',
      'headline', 'App TV360',
      'price_note', '30.000đ/tháng',
      'equipment', 'Ứng dụng TV360',
      'features', E'Xem truyền hình trực tuyến trên App TV360\nGiá 30.000đ/tháng theo ảnh quảng cáo',
      'conditions', 'Cần xác minh thời hạn chương trình trước khi cam kết với khách.'
    ),
    'goi-cuoc'
  ),
  (
    'tv360-co-ban-box',
    'TV360 cơ bản · Box',
    '60.000đ/tháng',
    'Gói truyền hình cơ bản dùng box đầu thu. Giá lấy từ ảnh quảng cáo, cần xác minh còn hiệu lực.',
    jsonb_build_object(
      'category', 'tv',
      'code', 'TV360 Cơ bản Box',
      'headline', 'Box đầu thu',
      'price_note', '60.000đ/tháng',
      'equipment', 'Box đầu thu TV360',
      'features', E'Xem trên box đầu thu\nGiá 60.000đ/tháng theo ảnh quảng cáo',
      'conditions', 'Quảng cáo ghi miễn phí công lắp đặt, đầu thu và remote. Cần xác minh điều kiện.'
    ),
    'goi-cuoc'
  ),
  (
    'tv360-nang-cao-app',
    'TV360 nâng cao · App',
    '50.000đ/tháng',
    'Gói truyền hình nâng cao xem trên ứng dụng TV360. Giá lấy từ ảnh quảng cáo, cần xác minh còn hiệu lực.',
    jsonb_build_object(
      'category', 'tv',
      'code', 'TV360 Nâng cao App',
      'headline', 'App TV360',
      'price_note', '50.000đ/tháng',
      'equipment', 'Ứng dụng TV360',
      'features', E'Xem truyền hình trực tuyến trên App TV360\nGiá 50.000đ/tháng theo ảnh quảng cáo',
      'conditions', 'Cần xác minh thời hạn chương trình trước khi cam kết với khách.'
    ),
    'goi-cuoc'
  ),
  (
    'tv360-nang-cao-box',
    'TV360 nâng cao · Box',
    '80.000đ/tháng',
    'Gói truyền hình nâng cao dùng box đầu thu. Giá lấy từ ảnh quảng cáo, cần xác minh còn hiệu lực.',
    jsonb_build_object(
      'category', 'tv',
      'code', 'TV360 Nâng cao Box',
      'headline', 'Box đầu thu',
      'price_note', '80.000đ/tháng',
      'equipment', 'Box đầu thu TV360',
      'features', E'Xem trên box đầu thu\nGiá 80.000đ/tháng theo ảnh quảng cáo',
      'conditions', 'Quảng cáo ghi miễn phí công lắp đặt, đầu thu và remote. Cần xác minh điều kiện.'
    ),
    'goi-cuoc'
  ),
  (
    'netcb4-t',
    'Combo WiFi + camera NETCB4_T',
    '205.000đ/tháng',
    'Combo Internet và camera. Ảnh không ghi tốc độ hay số Mesh, nên không suy diễn.',
    jsonb_build_object(
      'category', 'camera',
      'code', 'NETCB4_T',
      'headline', 'Tặng 01 camera',
      'price_note', '32 tỉnh và ngoại thành Hà Nội, TP.HCM · đã gồm VAT',
      'area_zone', '32 tỉnh và ngoại thành Hà Nội, TP.HCM',
      'equipment', 'Modem WiFi 6 theo quảng cáo · tặng 01 camera',
      'standalone', '205.000đ',
      'install_fee', 'Phí hòa mạng 300.000đ/thuê bao',
      'features', E'Tặng 01 camera trong nhà hoặc ngoài trời\nMiễn phí Cloud lưu trữ 01 ngày trong thời gian dùng FTTH\nModem WiFi 6 theo quảng cáo',
      'conditions', E'Phí hòa mạng 300.000đ/thuê bao, đã gồm VAT\nTốc độ và số Mesh chưa có trong ảnh\nKhông đóng trước, không đặt cọc là nội dung quảng cáo, cần xác minh'
    ),
    'goi-cuoc'
  ),
  (
    'meshcb4-t',
    'Combo WiFi + camera MESHCB4_T',
    '220.000đ/tháng',
    'Combo Internet Mesh và camera. Ảnh không ghi tốc độ hay số Mesh.',
    jsonb_build_object(
      'category', 'camera',
      'code', 'MESHCB4_T',
      'headline', 'Tặng 01 camera',
      'price_note', '32 tỉnh và ngoại thành Hà Nội, TP.HCM · đã gồm VAT',
      'area_zone', '32 tỉnh và ngoại thành Hà Nội, TP.HCM',
      'equipment', 'Gói Mesh · số Mesh chưa nêu trong ảnh · tặng 01 camera',
      'standalone', '220.000đ',
      'install_fee', 'Phí hòa mạng 300.000đ/thuê bao',
      'features', E'Tặng 01 camera trong nhà hoặc ngoài trời\nMiễn phí Cloud lưu trữ 01 ngày trong thời gian dùng FTTH',
      'conditions', E'Phí hòa mạng 300.000đ/thuê bao, đã gồm VAT\nTốc độ và số Mesh chưa có trong ảnh'
    ),
    'goi-cuoc'
  ),
  (
    'netcb4-h',
    'Combo WiFi + camera NETCB4_H',
    '245.000đ/tháng',
    'Combo Internet và camera cho nội thành Hà Nội. Ảnh không ghi tốc độ.',
    jsonb_build_object(
      'category', 'camera',
      'code', 'NETCB4_H',
      'headline', 'Tặng 01 camera',
      'price_note', 'Nội thành Hà Nội · đã gồm VAT',
      'area_zone', 'Nội thành Hà Nội',
      'equipment', 'Modem WiFi 6 theo quảng cáo · tặng 01 camera',
      'standalone', '245.000đ',
      'install_fee', 'Phí hòa mạng 300.000đ/thuê bao',
      'features', E'Tặng 01 camera trong nhà hoặc ngoài trời\nMiễn phí Cloud lưu trữ 01 ngày trong thời gian dùng FTTH',
      'conditions', 'Tốc độ chưa có trong ảnh. Không suy diễn từ gói Internet khác.'
    ),
    'goi-cuoc'
  ),
  (
    'meshcb4-h',
    'Combo WiFi + camera MESHCB4_H',
    '265.000đ/tháng',
    'Combo Internet Mesh và camera cho nội thành Hà Nội và TP.HCM. Ảnh không ghi số Mesh.',
    jsonb_build_object(
      'category', 'camera',
      'code', 'MESHCB4_H',
      'headline', 'Tặng 01 camera',
      'price_note', 'Nội thành Hà Nội và TP.HCM · đã gồm VAT',
      'area_zone', 'Nội thành Hà Nội và TP.HCM',
      'equipment', 'Gói Mesh · số Mesh chưa nêu trong ảnh · tặng 01 camera',
      'standalone', '265.000đ',
      'install_fee', 'Phí hòa mạng 300.000đ/thuê bao',
      'features', E'Tặng 01 camera trong nhà hoặc ngoài trời\nMiễn phí Cloud lưu trữ 01 ngày trong thời gian dùng FTTH',
      'conditions', 'Tốc độ và số Mesh chưa có trong ảnh.'
    ),
    'goi-cuoc'
  )
on conflict (slug) do nothing;

update public.package_edits
set details = jsonb_set(
  details,
  '{price_note}',
  '"Đơn lẻ ngoại thành 195.000đ · đơn lẻ nội thành 235.000đ. Giá combo truyền hình chỉ áp dụng ngoại thành."'::jsonb
)
where slug = 'netvt01-t'
  and details->>'price_note' = 'FTTH đơn lẻ · khu vực xã/ngoại thành';

update public.package_edits
set details = jsonb_set(
  details,
  '{price_note}',
  '"Đơn lẻ ngoại thành 240.000đ · đơn lẻ nội thành 265.000đ. Giá combo truyền hình chỉ áp dụng ngoại thành."'::jsonb
)
where slug = 'netvt2-t'
  and details->>'price_note' = 'FTTH đơn lẻ · khu vực xã/ngoại thành';

update public.package_edits
set details = jsonb_set(
  details,
  '{price_note}',
  '"Đơn lẻ ngoại thành 210.000đ · đơn lẻ nội thành 255.000đ. Giá combo truyền hình chỉ áp dụng ngoại thành."'::jsonb
)
where slug = 'meshvt1-t'
  and details->>'price_note' = 'FTTH đơn lẻ · kèm 1 Mesh';

update public.package_edits
set details = jsonb_set(
  details,
  '{price_note}',
  '"Đơn lẻ ngoại thành 245.000đ · đơn lẻ nội thành 289.000đ. Giá combo truyền hình chỉ áp dụng ngoại thành."'::jsonb
)
where slug = 'meshvt2-t'
  and details->>'price_note' = 'FTTH đơn lẻ · kèm 2 Mesh';

update public.package_edits
set details = jsonb_set(
  details,
  '{price_note}',
  '"Đơn lẻ ngoại thành 299.000đ · đơn lẻ nội thành 359.000đ. Giá combo truyền hình chỉ áp dụng ngoại thành."'::jsonb
)
where slug = 'meshvt3-t'
  and details->>'price_note' = 'FTTH đơn lẻ · kèm 3 Mesh';

update public.package_edits
set
  display_name = 'DN nhỏ MESHPRO1 (3 thiết bị)',
  description = 'Ảnh gốc ghi trùng mã MESHPRO1. Dòng này là gói 3 thiết bị, IP động, trong nước 500 Mbps tối đa 1 Gbps, quốc tế 5 Mbps, giá 600.000đ/tháng. Mã chính thức cần xác minh.',
  details = details || jsonb_build_object(
    'code', 'MESHPRO1',
    'price_note', 'Cần xác minh: ảnh ghi trùng mã MESHPRO1 cho gói 3 thiết bị, 600.000đ'
  )
where slug = 'meshpro2'
  and display_name = 'DN nhỏ MESHPRO2 (3 thiết bị)';

insert into public.package_edits (slug, display_name, price, description, details, source)
values
  (
    '__promo_wifi6',
    'Wi-Fi 6',
    '',
    '',
    jsonb_build_object('items', jsonb_build_array(
      jsonb_build_object(
        'id', 'prepaid-6-ngoai-thanh',
        'title', 'Đóng trước 6 tháng · ngoại thành',
        'description', 'Bảng combo ngoại thành: không tặng tháng, phí hòa mạng còn 200.000đ. Không áp dụng đại trà.'
      ),
      jsonb_build_object(
        'id', 'prepaid-12-ngoai-thanh',
        'title', 'Đóng trước 12 tháng · ngoại thành',
        'description', 'Bảng combo ngoại thành: tặng 1 tháng, phí hòa mạng còn 100.000đ. Không áp dụng đại trà.'
      ),
      jsonb_build_object(
        'id', 'prepaid-don-le',
        'title', 'Đóng trước · bảng Internet đơn lẻ',
        'description', 'Đóng 6 tháng không tặng cước. Đóng 12 tháng tặng 1 tháng. Phí hòa mạng 300.000đ. Giá đã gồm VAT.'
      ),
      jsonb_build_object(
        'id', 'mesh-vt1h',
        'title', 'MESH VT1H – GIAITRI',
        'description', 'Quảng cáo 300 Mbps, Wi-Fi 6 + Mesh, TV360. Chưa có giá. Cần xác minh.'
      )
    )),
    'uu-dai'
  ),
  (
    '__promo_wifi7',
    'Wi-Fi 7',
    '',
    '',
    jsonb_build_object('items', jsonb_build_array(
      jsonb_build_object(
        'id', 'no-prepaid',
        'title', 'Không đóng trước',
        'description', 'Theo quảng cáo Wi-Fi 7. Cần xác minh thời hạn chương trình, không ghi thành cam kết cố định.'
      ),
      jsonb_build_object(
        'id', 'no-deposit',
        'title', 'Không đặt cọc',
        'description', 'Theo quảng cáo Wi-Fi 7. Cần xác minh trước khi áp dụng cho từng gói.'
      ),
      jsonb_build_object(
        'id', 'wifi7',
        'title', 'Modem Wi-Fi 7',
        'description', 'Trang bị Modem hoặc Mesh Wi-Fi 7 theo đúng từng mã gói.'
      )
    )),
    'uu-dai'
  ),
  (
    '__promo_business',
    'Doanh nghiệp',
    '',
    '',
    jsonb_build_object('items', jsonb_build_array(
      jsonb_build_object(
        'id', 'vat-included',
        'title', 'Giá đã gồm VAT',
        'description', 'Bảng báo giá doanh nghiệp ghi đơn giá đã bao gồm VAT.'
      ),
      jsonb_build_object(
        'id', 'hoa-mang',
        'title', 'Phí hòa mạng',
        'description', '300.000đ theo bảng doanh nghiệp. Cần xác minh bảng còn hiệu lực.'
      ),
      jsonb_build_object(
        'id', 'meshpro-trung-ma',
        'title', 'Trùng mã MESHPRO1',
        'description', 'Ảnh có hai dòng cùng mã MESHPRO1. Dòng 3 thiết bị, 600.000đ cần xác minh mã. Không tự đặt tên mới.'
      ),
      jsonb_build_object(
        'id', 'bang-gia-hcm',
        'title', 'Bảng giá TP.HCM',
        'description', 'Bảng thuộc Viettel TP. Hồ Chí Minh. Chưa xác nhận đây là giá hiện hành.'
      )
    )),
    'uu-dai'
  ),
  (
    '__promo_tv',
    'Truyền hình',
    '',
    '',
    jsonb_build_object('items', jsonb_build_array(
      jsonb_build_object(
        'id', 'lap-dat-box',
        'title', 'Lắp đặt, đầu thu, remote',
        'description', 'Quảng cáo ghi miễn phí công lắp đặt, đầu thu và remote. Cần xác minh gói được áp dụng.'
      ),
      jsonb_build_object(
        'id', 'tang-thang',
        'title', 'Tặng 1–2 tháng cước',
        'description', 'Có trên quảng cáo đăng ký Internet - truyền hình. Chưa rõ gói và điều kiện.'
      ),
      jsonb_build_object(
        'id', 'kenh-168',
        'title', '168 kênh',
        'description', 'Quảng cáo ghi xem miễn phí 168 kênh. Không khẳng định danh sách kênh khi chưa xác minh.'
      ),
      jsonb_build_object(
        'id', 'goi-noi-dung',
        'title', 'STAR, SUN, HOME, K+, STANDARD, HBO GO',
        'description', 'Các tên này có trên ảnh nhưng không có giá. Không chào bán thành gói riêng.'
      )
    )),
    'uu-dai'
  ),
  (
    '__promo_camera',
    'Camera',
    '',
    '',
    jsonb_build_object('items', jsonb_build_array(
      jsonb_build_object(
        'id', 'tang-camera',
        'title', 'Tặng 01 camera',
        'description', 'Combo NETCB4 và MESHCB4 tặng 01 camera trong nhà hoặc ngoài trời.'
      ),
      jsonb_build_object(
        'id', 'cloud-1-ngay',
        'title', 'Cloud 01 ngày',
        'description', 'Miễn phí lưu trữ 01 ngày trong suốt thời gian dùng FTTH của combo.'
      ),
      jsonb_build_object(
        'id', 'hoa-mang-combo',
        'title', 'Phí hòa mạng combo',
        'description', '300.000đ/thuê bao, giá combo đã gồm VAT.'
      ),
      jsonb_build_object(
        'id', 'camera-chua-gia',
        'title', 'Camera bán lẻ',
        'description', 'Ảnh không có mã và giá camera đơn lẻ. Không đưa vào danh mục sản phẩm. Liên hệ tư vấn.'
      ),
      jsonb_build_object(
        'id', 'cloud-12k',
        'title', 'Cloud chỉ từ 12.000đ',
        'description', 'Có trên quảng cáo Home Camera. Chưa rõ chu kỳ tính phí, cần xác minh.'
      )
    )),
    'uu-dai'
  ),
  (
    '__promo_smoke',
    'Cảm biến khói',
    '',
    '',
    jsonb_build_object('items', jsonb_build_array(
      jsonb_build_object(
        'id', 'goi-ap-dung',
        'title', 'Gắn với gói Internet sẵn có',
        'description', 'NETVT2 tặng 1 cảm biến, MESHVT2 tặng 2, MESHVT3 tặng 3. Giá tháng giữ nguyên bảng đơn lẻ. Khu vực Hà Nội và TP.HCM.'
      ),
      jsonb_build_object(
        'id', 'dong-truoc-12',
        'title', 'Đóng trước 12 tháng',
        'description', 'Tặng 1 tháng sử dụng. Phí hòa mạng 300.000đ. Giá đã gồm VAT.'
      ),
      jsonb_build_object(
        'id', 'bao-hiem',
        'title', 'Bảo hiểm cháy nổ',
        'description', 'Tặng bảo hiểm MIC, quyền lợi đến 200 triệu theo điều khoản. Kết thúc khi ngừng Internet Viettel.'
      ),
      jsonb_build_object(
        'id', 'bao-hanh',
        'title', 'Bảo hành và bảo dưỡng',
        'description', 'Bảo dưỡng 12 tháng/lần. Bảo hành lỗi nhà sản xuất 24 tháng. Cảnh báo tại chỗ và từ xa.'
      )
    )),
    'uu-dai'
  )
on conflict (slug) do update
set
  display_name = excluded.display_name,
  description = excluded.description,
  details = excluded.details,
  source = excluded.source,
  updated_at = now();
