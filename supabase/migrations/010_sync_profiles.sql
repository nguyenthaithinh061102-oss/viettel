-- Copy every Authentication user into public.profiles.
-- Run once in the Supabase SQL Editor. Safe to run again.
-- Existing profile rows keep their role.

create or replace function public.sync_profile_from_auth()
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
      nullif(new.raw_user_meta_data->>'name', ''),
      nullif(split_part(coalesce(new.email, ''), '@', 1), ''),
      ''
    ),
    coalesce(new.email, ''),
    'user'
  )
  on conflict (id) do update
  set
    email = excluded.email,
    name = coalesce(nullif(public.profiles.name, ''), excluded.name);

  return new;
end;
$$;

revoke all on function public.sync_profile_from_auth() from public, anon, authenticated;

drop trigger if exists on_auth_user_synced on auth.users;

create trigger on_auth_user_synced
  after insert or update of email, raw_user_meta_data on auth.users
  for each row
  execute function public.sync_profile_from_auth();

insert into public.profiles (id, name, email, role)
select
  u.id,
  coalesce(
    nullif(u.raw_user_meta_data->>'name', ''),
    nullif(split_part(coalesce(u.email, ''), '@', 1), ''),
    ''
  ),
  coalesce(u.email, ''),
  'user'
from auth.users u
where not exists (
  select 1 from public.profiles p where p.id = u.id
);

drop policy if exists "Users can insert own profile" on public.profiles;

create policy "Users can insert own profile"
  on public.profiles
  for insert
  to authenticated
  with check (
    auth.uid() = id
    and role = 'user'
  );

grant insert on table public.profiles to authenticated;
