-- Cho quản trị viên đổi vai trò của tài khoản khác.
-- Chạy trong SQL Editor sau 002_admin_access.sql và 010_profile_signup_security.sql.
-- Không ai tự nâng quyền của chính mình. Người thường vẫn không đổi được role.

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

  if next_role <> 'admin' and exists (
    select 1 from public.profiles where id = target and role = 'admin'
  ) then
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

  if not found then
    raise exception 'profile not found';
  end if;
end;
$$;

revoke all on function public.set_user_role(uuid, text) from public, anon;
grant execute on function public.set_user_role(uuid, text) to authenticated;
