-- Fields for the post editor: tags, SEO, and the last edit time.
-- Run once in the Supabase SQL Editor after 011_content_fields.sql.

alter table public.post
  add column if not exists extras jsonb not null default '{}'::jsonb;

alter table public.post
  add column if not exists updated_at timestamptz not null default now();
