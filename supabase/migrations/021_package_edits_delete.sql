-- Cho quản trị viên xóa hẳn một dòng package_edits.
-- Chạy một lần trong SQL Editor sau 005_package_edits.sql.

grant delete on table public.package_edits to authenticated;

drop policy if exists "Admin deletes package edits" on public.package_edits;
create policy "Admin deletes package edits"
  on public.package_edits
  for delete
  to authenticated
  using (public.is_admin());
