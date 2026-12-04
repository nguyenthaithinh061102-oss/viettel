-- Public image bucket. Database columns keep only the URL.
-- Run once in the Supabase SQL Editor.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'media',
  'media',
  true,
  104857600,
  array['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public reads media" on storage.objects;
drop policy if exists "Admin uploads media" on storage.objects;
drop policy if exists "Admin updates media" on storage.objects;
drop policy if exists "Admin deletes media" on storage.objects;

create policy "Public reads media"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'media');

create policy "Admin uploads media"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'media' and public.is_admin());

create policy "Admin updates media"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'media' and public.is_admin())
  with check (bucket_id = 'media' and public.is_admin());

create policy "Admin deletes media"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'media' and public.is_admin());
