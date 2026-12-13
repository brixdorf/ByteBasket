# ByteBasket

ByteBasket is a mobile campus-essentials browsing app. Students can explore stationery, snacks, study gear, bottles, and room essentials. It is a browsing interface only: there is no cart, login, or checkout.

Built with **Expo**, **React Native**, **TypeScript**, **Expo Router**, and **Supabase** (a hosted PostgreSQL database with an automatic API).

**Key terms:**

- **Expo** is a toolkit for building React Native apps.
- **Expo Router** turns files in `src/app/` into screens.
- **PostgreSQL** is the database engine that stores data in tables.
- **Supabase** hosts the PostgreSQL database and serves it through an API.
- **RLS (Row Level Security)** is a database switch that controls which rows a client can read or change.

## Setup

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Create your local settings file from the template:

   ```bash
   cp .env.example .env
   ```

   Fill in `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY` with your own Supabase project's URL and **publishable** key. Never commit `.env`.

3. Create the database by running these files once, in order, in the Supabase SQL Editor:
   - `database/schema.sql` (tables and constraints)
   - `database/seed.sql` (starter campus catalogue)
   - `database/permissions.sql` (read-only access)

4. Start the app:

   ```bash
   pnpm run android
   ```

Requires Node 20 or newer, pnpm, and an Android emulator set up in Android Studio.

## Architecture

```
Supabase (PostgreSQL)  →  utils/supabase.ts  →  screens in src/app/
                                                 ├── Home: loads categories
                                                 └── Category: loads products for one category
```

All categories and products come from Supabase. The app has no bundled catalogue data.

## Database schema

```
category (1) ──────< products (many)
  id          bigint, primary key
  name        text, unique, not null
  image       text (https URL)
  created_at  timestamptz

products
  id           bigint, primary key
  name         text, not null
  image        text (https URL)
  quantity     text, e.g. "1 pack of 3"
  price        numeric(10,2), must be >= 0
  category_id  bigint, foreign key to category.id
```

- **One-to-many relationship:** one category holds many products. Each product stores the `id` of its category in `category_id`.
- **Foreign key with `on delete restrict`:** a category that still has products cannot be deleted.
- **Price is a number** so it can be sorted and compared. **Quantity is text** because it describes a pack, such as "6 bars".

## Navigation flow

```
Root Stack (src/app/_layout.tsx)
├── (tabs)  →  Tab bar: Home, Explore  (src/app/(tabs)/)
│             └── Home: search, live category grid
└── category/[id]  →  Opens on top of the tabs when a category is tapped
                      ├── valid id:   live product list (two columns)
                      ├── empty:      "No products yet"
                      ├── invalid id: "Category not found"
                      └── error:      request error message
```

- **Stack** is a navigator where screens are pushed on top of each other, with a Back button.
- **Dynamic route `[id]`** means one file handles every category. The `id` comes from the URL.

## Folder structure

```
database/
  schema.sql             Tables and constraints
  seed.sql               Starter catalogue data
  queries.sql            Practice SQL queries
  permissions.sql        Read-only grants and policies
docs/
  api_tests.md           Postman and permission test evidence
  screenshots/           App screenshots
src/
  app/
    _layout.tsx          Root stack and theme
    (tabs)/
      _layout.tsx        Tab bar
      index.tsx          Home screen (live categories)
      explore.tsx        Explore screen (template)
    category/
      [id].tsx           Category screen (live products)
  components/
    CategoryCard.tsx     Tappable category tile
    ProductCard.tsx      Product tile with ADD button
    app-tabs.tsx        Tab bar setup
  types/
    category.ts          Category type
    product.ts           Product type
utils/
  supabase.ts            Supabase client
.env.example             Empty settings template
```

Files such as `animated-icon.tsx` and `themed-text.tsx` come from the Expo template and are not used by the app's own screens.

## TypeScript models

```ts
// src/types/category.ts
type Category = {
  id: string;
  name: string;
  image: string;
};

// src/types/product.ts
type Product = {
  id: string;
  name: string;
  image: string;
  quantity: string;
  price: number;
  category_id: string; // must match a Category.id
};
```

The database returns numeric IDs. The app converts them to strings, and converts `price` to a number, before using them.

## Security model

- **Publishable key only.** The app contains only the publishable key. It is designed to be public, and it can only read data.
- **No secret keys.** The database password and service-role key are never in the app, in Git, or in the README.
- **Read-only grants.** The `anon` and `authenticated` roles have SELECT only. INSERT, UPDATE, DELETE, and TRUNCATE are denied.
- **RLS stays on.** Both tables have SELECT policies that allow reading catalogue rows. There are no write policies.
- **Verified with Postman.** A guest PATCH to change a price returns `42501 permission denied`, and the price stays unchanged. See `docs/api_tests.md`.

## Test scenarios

| #   | Scenario                                    | Expected result                                                  |
| --- | ------------------------------------------- | ---------------------------------------------------------------- |
| 1   | Open the app                                | Home loads the five categories from Supabase                     |
| 2   | Type in search                              | "Searching for: ..." appears                                     |
| 3   | Type only spaces                            | Preview stays hidden                                             |
| 4   | Tap Clear                                   | Search text and preview disappear                                |
| 5   | Tap a category                              | Its name and only its own products appear                        |
| 6   | Odd-count category (Stationery, Study Gear) | 3 cards, last card keeps equal width                             |
| 7   | Tap ADD                                     | Alert names the product; nothing is saved                        |
| 8   | Back button                                 | Returns to Home                                                  |
| 9   | Switch tabs                                 | Home and Explore both work                                       |
| 10  | Live update                                 | A price changed in Supabase appears after reopening the category |
| 11  | Empty category                              | "No products yet" appears                                        |
| 12  | Invalid category id (e.g. `999`)            | "Category not found" appears without a crash                     |
| 13  | Missing `.env` values                       | Home shows a readable settings error                             |

Test 11 was checked by temporarily filtering to no products. Test 12 was checked by temporarily sending id `999` from Home. Both edits were reverted.

## Known limitations

- Product images come from Unsplash. If the network is slow or blocked, images may not load. The cards still show the name, quantity and price.
- Some seeded images are reused across products, which is fine for a demo.

## Screenshots

| Home                               | Category                                   | Empty category                                | Not found                                    |
| ---------------------------------- | ------------------------------------------ | --------------------------------------------- | -------------------------------------------- |
| ![Home](docs/screenshots/home.png) | ![Category](docs/screenshots/category.png) | ![Empty](docs/screenshots/empty_category.png) | ![Not found](docs/screenshots/not_found.png) |

## Scope

Not included, by design: login, cart, quantity changes, checkout, payments, persistent local storage, and realtime updates.
