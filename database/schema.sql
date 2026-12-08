-- Categories (one row per shelf in the store)
create table public.category (
  id bigint generated always as identity primary key,
  name text not null unique,
  image text not null check (image like 'https://%'),
  created_at timestamptz not null default now()
);

-- Products (many products belong to one category)
create table public.products (
  id bigint generated always as identity primary key,
  name text not null,
  image text not null check (image like 'https://%'),
  quantity text not null,
  price numeric(10, 2) not null check (price >= 0),
  category_id bigint not null references public.category (id) on delete restrict
);

-- Turn on Row Level Security for both tables
alter table public.category enable row level security;
alter table public.products enable row level security;