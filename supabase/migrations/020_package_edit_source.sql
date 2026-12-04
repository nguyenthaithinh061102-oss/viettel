-- Phân biệt dòng gói cước và dòng ưu đãi trong package_edits.
-- Chạy một lần trong Supabase SQL Editor sau 015_seed_promo_groups.sql.

alter table public.package_edits
  add column if not exists source text not null default 'goi-cuoc';

alter table public.package_edits
  drop constraint if exists package_edits_source_check;

alter table public.package_edits
  add constraint package_edits_source_check
  check (source in ('goi-cuoc', 'uu-dai'));

update public.package_edits
set source = 'uu-dai'
where starts_with(slug, '__promo_');
