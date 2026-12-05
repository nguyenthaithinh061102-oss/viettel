-- Địa chỉ chi tiết khách nhập ở form liên hệ.
-- Chạy một lần trong SQL Editor sau 009_contact_messages.sql.

alter table public.contact_messages
  add column if not exists address text not null default '';

create or replace function public.contact_messages_before_insert()
returns trigger
language plpgsql
as $$
begin
  new.name := left(btrim(coalesce(new.name, '')), 120);
  new.phone := left(regexp_replace(coalesce(new.phone, ''), '\s', '', 'g'), 20);
  new.email := left(btrim(coalesce(new.email, '')), 160);
  new.package_slug := left(btrim(coalesce(new.package_slug, '')), 80);
  new.package_name := left(btrim(coalesce(new.package_name, '')), 160);
  new.area_slug := left(btrim(coalesce(new.area_slug, '')), 80);
  new.area_name := left(btrim(coalesce(new.area_name, '')), 160);
  new.address := left(btrim(coalesce(new.address, '')), 300);
  new.message := left(btrim(coalesce(new.message, '')), 2000);
  new.status := 'new';
  new.created_at := now();

  if char_length(new.name) < 1 then
    raise exception 'name required';
  end if;

  if new.phone !~ '^[0-9+]{8,20}$' then
    raise exception 'phone invalid';
  end if;

  if new.email <> '' and new.email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'email invalid';
  end if;

  return new;
end;
$$;
