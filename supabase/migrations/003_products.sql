-- Admin can create and edit products.
-- Run once in the Supabase SQL Editor after 002_admin_access.sql.

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null default '',
  price text not null,
  category text not null default '',
  status text not null default 'draft' check (status in ('draft', 'active', 'archived')),
  created_at timestamptz not null default now()
);

alter table public.products add column if not exists name text;
alter table public.products add column if not exists description text not null default '';
alter table public.products add column if not exists price text;
alter table public.products add column if not exists category text not null default '';
alter table public.products add column if not exists status text not null default 'draft';
alter table public.products add column if not exists created_at timestamptz not null default now();

alter table public.products enable row level security;

drop policy if exists "Admin reads products" on public.products;
drop policy if exists "Admin inserts products" on public.products;
drop policy if exists "Admin updates products" on public.products;
drop policy if exists "Admin deletes products" on public.products;

create policy "Admin reads products"
  on public.products
  for select
  to authenticated
  using (public.is_admin());

create policy "Admin inserts products"
  on public.products
  for insert
  to authenticated
  with check (public.is_admin());

create policy "Admin updates products"
  on public.products
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin deletes products"
  on public.products
  for delete
  to authenticated
  using (public.is_admin());

drop policy if exists "Public reads active products" on public.products;

create policy "Public reads active products"
  on public.products
  for select
  to anon, authenticated
  using (status = 'active');

grant select on table public.products to anon;
grant select, insert, update, delete on table public.products to authenticated;
