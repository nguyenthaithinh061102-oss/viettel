-- News posts created from the admin. The table name is public.post.
-- Run once in the Supabase SQL Editor.

create table if not exists public.post (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  content text not null default '',
  status text not null default 'published' check (status in ('draft', 'published')),
  created_at timestamptz not null default now()
);

alter table public.post enable row level security;

drop policy if exists "Public reads published posts" on public.post;
drop policy if exists "Admin reads posts" on public.post;
drop policy if exists "Admin inserts posts" on public.post;
drop policy if exists "Admin updates posts" on public.post;
drop policy if exists "Admin deletes posts" on public.post;

create policy "Public reads published posts"
  on public.post
  for select
  to anon, authenticated
  using (status = 'published');

create policy "Admin reads posts"
  on public.post
  for select
  to authenticated
  using (public.is_admin());

create policy "Admin inserts posts"
  on public.post
  for insert
  to authenticated
  with check (public.is_admin());

create policy "Admin updates posts"
  on public.post
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin deletes posts"
  on public.post
  for delete
  to authenticated
  using (public.is_admin());

grant select on table public.post to anon, authenticated;
grant insert, update, delete on table public.post to authenticated;
