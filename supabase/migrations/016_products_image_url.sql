-- Cột đường dẫn ảnh của sản phẩm. Không lưu file vào bảng.
-- Chạy trong SQL Editor. Chỉ sửa public.products, không đụng bảng bài viết.

alter table public.products
  add column if not exists image_url text not null default '';
