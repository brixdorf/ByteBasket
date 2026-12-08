-- 1. All categories and all products
select * from public.category order by id;
select * from public.products order by id;

-- 2. Products in one category (replace 'Snacks' to try another)
select p.* from public.products p
join public.category c on c.id = p.category_id
where c.name = 'Snacks';

-- 3. Case-insensitive partial name search
select * from public.products where name ilike '%pen%';

-- 4a. Products under ₹100
select * from public.products where price < 100;

-- 4b. Products sorted by price, cheapest first
select * from public.products order by price asc;

-- 5. Products joined with category names
select p.name, p.price, c.name as category
from public.products p
join public.category c on c.id = p.category_id
order by c.name, p.name;

-- 6. Product count per category, including empty categories
select c.name, count(p.id) as product_count
from public.category c
left join public.products p on p.category_id = c.id
group by c.name
order by c.name;

-- 7. Targeted update: change one product's image only
update public.products
set image = 'https://picsum.photos/seed/cs-notebook-v2/300/300'
where name = 'A5 Ruled Notebook'
returning id, name, image;