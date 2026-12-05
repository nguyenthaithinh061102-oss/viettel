-- Bỏ cờ ẩn dùng lúc thử. Mọi dòng package_edits đều là dữ liệu thật.
-- Chạy một lần trong SQL Editor.

update public.package_edits
set details = details - 'hidden' - 'removed'
where details ? 'hidden'
   or details ? 'removed';
