-- Let the website read published rows in public.posts, and let an admin manage them.
-- Run once in the Supabase SQL Editor if saving or loading posts says there is no permission.

alter table public.posts enable row level security;

drop policy if exists "Public reads published posts" on public.posts;
drop policy if exists "Admin reads posts" on public.posts;
drop policy if exists "Admin inserts posts" on public.posts;
drop policy if exists "Admin updates posts" on public.posts;
drop policy if exists "Admin deletes posts" on public.posts;

create policy "Public reads published posts"
  on public.posts
  for select
  to anon, authenticated
  using (status = 'published');

create policy "Admin reads posts"
  on public.posts
  for select
  to authenticated
  using (public.is_admin());

create policy "Admin inserts posts"
  on public.posts
  for insert
  to authenticated
  with check (public.is_admin());

create policy "Admin updates posts"
  on public.posts
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin deletes posts"
  on public.posts
  for delete
  to authenticated
  using (public.is_admin());

grant select on table public.posts to anon, authenticated;
grant insert, update, delete on table public.posts to authenticated;
