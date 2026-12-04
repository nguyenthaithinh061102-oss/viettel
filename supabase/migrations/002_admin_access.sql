-- Admin access on public.profiles.
-- Live columns: id, name, email, role, last_sign_in_at, created_at.
-- Run once in the Supabase SQL Editor. Safe to run again.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null default '',
  email text not null default '',
  role text not null default 'user' check (role in ('admin', 'user')),
  last_sign_in_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.profiles add column if not exists name text not null default '';
alter table public.profiles add column if not exists email text not null default '';
alter table public.profiles add column if not exists role text not null default 'user';
alter table public.profiles add column if not exists last_sign_in_at timestamptz;
alter table public.profiles add column if not exists created_at timestamptz not null default now();

alter table public.profiles enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

create or replace function public.current_profile_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role
  from public.profiles
  where id = auth.uid();
$$;

revoke all on function public.is_admin() from public;
revoke all on function public.current_profile_role() from public;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.current_profile_role() to authenticated;

drop policy if exists "Users can view own profile" on public.profiles;
drop policy if exists "Users can update own profile" on public.profiles;
drop policy if exists "Admin can view all profiles" on public.profiles;

create policy "Users can view own profile"
  on public.profiles
  for select
  to authenticated
  using (auth.uid() = id);

create policy "Admin can view all profiles"
  on public.profiles
  for select
  to authenticated
  using (public.is_admin());

create policy "Users can update own profile"
  on public.profiles
  for update
  to authenticated
  using (auth.uid() = id)
  with check (
    auth.uid() = id
    and role is not distinct from public.current_profile_role()
  );

grant select, update on table public.profiles to authenticated;

insert into public.profiles (id, name, email, role)
select
  u.id,
  coalesce(u.raw_user_meta_data->>'name', split_part(u.email, '@', 1), ''),
  coalesce(u.email, ''),
  'user'
from auth.users u
on conflict (id) do update
set
  email = excluded.email,
  name = coalesce(nullif(public.profiles.name, ''), excluded.name);

update public.profiles
set role = 'admin'
where id = (
  select p.id
  from public.profiles p
  join auth.users u on u.id = p.id
  order by u.created_at
  limit 1
)
and not exists (
  select 1 from public.profiles where role = 'admin'
);
