-- Thêm vai trò quản trị chỉ xem.
-- admin: xem và chỉnh sửa, được cấp quyền.
-- admin_view: chỉ xem trang quản trị.
-- user: không vào trang quản trị.
-- Chạy trong SQL Editor sau 018_admin_grant_role.sql.

alter table public.profiles drop constraint if exists profiles_role_check;
alter table public.profiles
  add constraint profiles_role_check
  check (role in ('admin', 'admin_view', 'user'));

create or replace function public.can_view_admin()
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
      and role in ('admin', 'admin_view')
  );
$$;

revoke all on function public.can_view_admin() from public, anon;
grant execute on function public.can_view_admin() to authenticated;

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
    if not (
      public.is_admin()
      and old.id is distinct from auth.uid()
      and new.role in ('admin', 'admin_view', 'user')
    ) then
      new.role := old.role;
    end if;
  end if;

  return new;
end;
$$;

create or replace function public.set_user_role(target uuid, next_role text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  current_role text;
  remaining_admins integer;
begin
  if not public.is_admin() then
    raise exception 'not admin';
  end if;

  if next_role not in ('admin', 'admin_view', 'user') then
    raise exception 'invalid role';
  end if;

  if target = auth.uid() then
    raise exception 'cannot change own role';
  end if;

  select role into current_role
  from public.profiles
  where id = target;

  if current_role is null then
    raise exception 'profile not found';
  end if;

  if current_role = 'admin' and next_role <> 'admin' then
    select count(*) into remaining_admins
    from public.profiles
    where role = 'admin'
      and id <> target;
    if remaining_admins = 0 then
      raise exception 'last admin';
    end if;
  end if;

  update public.profiles
  set role = next_role
  where id = target;
end;
$$;

revoke all on function public.set_user_role(uuid, text) from public, anon;
grant execute on function public.set_user_role(uuid, text) to authenticated;

drop policy if exists "Admin can view all profiles" on public.profiles;
create policy "Admin can view all profiles"
  on public.profiles
  for select
  to authenticated
  using (public.can_view_admin());

drop policy if exists "Admin reads products" on public.products;
create policy "Admin reads products"
  on public.products
  for select
  to authenticated
  using (public.can_view_admin());

drop policy if exists "Admin reads posts" on public.posts;
create policy "Admin reads posts"
  on public.posts
  for select
  to authenticated
  using (public.can_view_admin());

drop policy if exists "Admin reads contact messages" on public.contact_messages;
create policy "Admin reads contact messages"
  on public.contact_messages
  for select
  to authenticated
  using (public.can_view_admin());
