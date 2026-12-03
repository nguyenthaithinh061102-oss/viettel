-- Thêm trạng thái "off" để admin tắt một tin nhắn liên hệ khỏi danh sách đang xử lý.
-- Chạy trong SQL Editor sau 009_contact_messages.sql.

alter table public.contact_messages
  drop constraint if exists contact_messages_status_check;

alter table public.contact_messages
  add constraint contact_messages_status_check
  check (status in ('new', 'read', 'off'));
