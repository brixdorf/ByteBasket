-- Read-only access for guests (anon) and logged-in users (authenticated)
revoke all on public.category from anon, authenticated;
revoke all on public.products from anon, authenticated;

grant select on public.category to anon, authenticated;
grant select on public.products to anon, authenticated;

-- Row policies: anyone may read catalogue rows; nobody gets write policies
drop policy if exists "Public can read categories" on public.category;
create policy "Public can read categories"
  on public.category for select
  to anon, authenticated
  using (true);

drop policy if exists "Public can read products" on public.products;
create policy "Public can read products"
  on public.products for select
  to anon, authenticated
  using (true);