-- Edits for the Internet, TV, and Camera packages shown on the site.
-- Run once in the Supabase SQL Editor after 002_admin_access.sql.

create table if not exists public.package_edits (
  slug text primary key,
  display_name text not null default '',
  price text not null default '',
  description text not null default '',
  updated_at timestamptz not null default now()
);

alter table public.package_edits enable row level security;

drop policy if exists "Public reads package edits" on public.package_edits;
drop policy if exists "Admin inserts package edits" on public.package_edits;
drop policy if exists "Admin updates package edits" on public.package_edits;

create policy "Public reads package edits"
  on public.package_edits
  for select
  to anon, authenticated
  using (true);

create policy "Admin inserts package edits"
  on public.package_edits
  for insert
  to authenticated
  with check (public.is_admin());

create policy "Admin updates package edits"
  on public.package_edits
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

grant select on table public.package_edits to anon, authenticated;
grant insert, update on table public.package_edits to authenticated;
