-- Extra fields for a package detail page: price table, specs, conditions.
-- Run after 005_package_edits.sql.

alter table public.package_edits
  add column if not exists details jsonb not null default '{}'::jsonb;
