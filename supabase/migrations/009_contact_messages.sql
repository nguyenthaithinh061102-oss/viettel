-- Contact form submissions. Public can insert; only admins can read.
-- Run once in the Supabase SQL Editor after 002_admin_access.sql.

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text not null default '',
  package_slug text not null default '',
  package_name text not null default '',
  area_slug text not null default '',
  area_name text not null default '',
  message text not null default '',
  status text not null default 'new' check (status in ('new', 'read')),
  created_at timestamptz not null default now()
);

create index if not exists contact_messages_created_at_idx
  on public.contact_messages (created_at desc);

alter table public.contact_messages enable row level security;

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

drop trigger if exists contact_messages_before_insert on public.contact_messages;

create trigger contact_messages_before_insert
  before insert on public.contact_messages
  for each row
  execute function public.contact_messages_before_insert();

grant execute on function public.contact_messages_before_insert() to anon, authenticated;

drop policy if exists "Anyone inserts contact messages" on public.contact_messages;
drop policy if exists "Admin reads contact messages" on public.contact_messages;
drop policy if exists "Admin updates contact messages" on public.contact_messages;
drop policy if exists "Admin deletes contact messages" on public.contact_messages;

create policy "Anyone inserts contact messages"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (true);

create policy "Admin reads contact messages"
  on public.contact_messages
  for select
  to authenticated
  using (public.is_admin());

create policy "Admin updates contact messages"
  on public.contact_messages
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin deletes contact messages"
  on public.contact_messages
  for delete
  to authenticated
  using (public.is_admin());

grant insert on table public.contact_messages to anon, authenticated;
grant select, update, delete on table public.contact_messages to authenticated;
