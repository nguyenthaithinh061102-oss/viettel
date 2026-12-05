-- Close self-promotion to admin, and create a profile when someone signs up.
-- Run once in the Supabase SQL Editor after 002_admin_access.sql. Safe to run again.
-- Existing admin rows are kept. Role changes from the website are ignored.
-- Promoting an admin stays a manual SQL update in the SQL Editor.

drop policy if exists "Users can insert own profile" on public.profiles;

revoke insert, delete, truncate on table public.profiles from public, anon, authenticated;
revoke update on table public.profiles from public, anon, authenticated;
grant select on table public.profiles to authenticated;
grant update (last_sign_in_at) on table public.profiles to authenticated;

create or replace function public.protect_profile_role()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    if auth.uid() is not null then
      new.role := 'user';
    end if;
    return new;
  end if;

  if new.role is distinct from old.role and auth.uid() is not null then
    new.role := old.role;
  end if;

  return new;
end;
$$;

revoke all on function public.protect_profile_role() from public, anon, authenticated;
grant execute on function public.protect_profile_role() to authenticated, service_role;

drop trigger if exists protect_profile_role on public.profiles;

create trigger protect_profile_role
  before insert or update on public.profiles
  for each row
  execute function public.protect_profile_role();

drop policy if exists "Users can update own profile" on public.profiles;

create policy "Users can update own profile"
  on public.profiles
  for update
  to authenticated
  using (auth.uid() = id)
  with check (
    auth.uid() = id
    and role is not distinct from public.current_profile_role()
  );

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, name, email, role)
  values (
    new.id,
    coalesce(
      new.raw_user_meta_data->>'name',
      split_part(coalesce(new.email, ''), '@', 1),
      ''
    ),
    coalesce(new.email, ''),
    'user'
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

revoke all on function public.handle_new_user() from public, anon, authenticated;

do $$
begin
  if exists (select 1 from pg_roles where rolname = 'supabase_auth_admin') then
    grant execute on function public.handle_new_user() to supabase_auth_admin;
  end if;
end $$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

insert into public.profiles (id, name, email, role)
select
  u.id,
  coalesce(
    u.raw_user_meta_data->>'name',
    split_part(coalesce(u.email, ''), '@', 1),
    ''
  ),
  coalesce(u.email, ''),
  'user'
from auth.users u
on conflict (id) do update
set
  email = excluded.email,
  name = coalesce(nullif(public.profiles.name, ''), excluded.name);
