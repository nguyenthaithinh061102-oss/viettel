-- Let the public website read products that are on sale.
-- Safe to run again after 003_products.sql.

alter table public.products enable row level security;

drop policy if exists "Public reads active products" on public.products;

create policy "Public reads active products"
  on public.products
  for select
  to anon, authenticated
  using (status = 'active');

grant select on table public.products to anon;
