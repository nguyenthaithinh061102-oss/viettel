-- Extra fields the admin screens store on products and posts.
-- Run once in the Supabase SQL Editor after 003_products.sql and 008_site_posts.sql.
-- Bài viết nằm ở bảng public.post.

alter table public.products
  add column if not exists image_url text not null default '';

alter table public.post
  add column if not exists category text not null default 'news';

alter table public.post
  add column if not exists image_url text not null default '';

alter table public.post
  drop constraint if exists post_category_check;

alter table public.post
  add constraint post_category_check
  check (category in ('news', 'update', 'guides'));
