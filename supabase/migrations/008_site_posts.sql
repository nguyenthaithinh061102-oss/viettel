-- News posts created from the admin.
-- Run once in the Supabase SQL Editor.

create table if not exists public.site_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  content text not null default '',
  status text not null default 'published' check (status in ('draft', 'published')),
  created_at timestamptz not null default now()
);

alter table public.site_posts enable row level security;

drop policy if exists "Public reads published posts" on public.site_posts;
drop policy if exists "Admin reads posts" on public.site_posts;
drop policy if exists "Admin inserts posts" on public.site_posts;
drop policy if exists "Admin updates posts" on public.site_posts;
drop policy if exists "Admin deletes posts" on public.site_posts;

create policy "Public reads published posts"
  on public.site_posts
  for select
  to anon, authenticated
  using (status = 'published');

create policy "Admin reads posts"
  on public.site_posts
  for select
  to authenticated
  using (public.is_admin());

create policy "Admin inserts posts"
  on public.site_posts
  for insert
  to authenticated
  with check (public.is_admin());

create policy "Admin updates posts"
  on public.site_posts
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin deletes posts"
  on public.site_posts
  for delete
  to authenticated
  using (public.is_admin());

grant select on table public.site_posts to anon, authenticated;
grant insert, update, delete on table public.site_posts to authenticated;
