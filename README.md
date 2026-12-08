# ByteBasket

ByteBasket is a mobile campus-essentials browsing app. Students can explore stationery, snacks, study gear, bottles, and room essentials. It is a browsing interface only, with no checkout or cart.

Built with **Expo**, **React Native**, **TypeScript**, and **Expo Router**.

**Key terms:**

- **Expo** is a toolkit for building React Native apps.
- **Expo Router** turns files in `src/app/` into screens.
- **TypeScript** is JavaScript with type labels that catch mistakes early.

## Setup

```bash
pnpm install
pnpm run android
```

Requires Node 20 or newer, pnpm, and an Android emulator (set up in Android Studio).

## Navigation flow

```
Root Stack (src/app/_layout.tsx)
├── (tabs)  →  Tab bar: Home, Explore  (src/app/(tabs)/)
│             └── Home: search, category grid
└── category/[id]  →  Opens on top of the tabs when a category is tapped
                      ├── valid id:   product list (two columns)
                      ├── empty:      "No products yet"
                      └── invalid id: "Category not found"
```

- **Stack** is a navigator where screens are pushed on top of each other, with a Back button.
- **Dynamic route** `[id]` means one file handles every category. The `id` comes from the URL.

## Folder structure

```
src/
  app/
    _layout.tsx            Root stack and theme
    (tabs)/
      _layout.tsx          Tab bar
      index.tsx            Home screen
      explore.tsx          Explore screen (template)
    category/
      [id].tsx             Category screen (products or not-found)
  components/
    CategoryCard.tsx       Tappable category tile
    ProductCard.tsx        Product tile with ADD button
    app-tabs.tsx           Tab bar setup
  data/
    categories.ts          Category type and mock list
    products.ts            Product type and mock list
docs/
  screenshots/             App screenshots
```

Files such as `animated-icon.tsx` and `themed-text.tsx` come from the Expo template and are not used by the app's own screens.

## TypeScript models

```ts
// src/data/categories.ts
type Category = {
  id: string;
  name: string;
  image: string;
};

// src/data/products.ts
type Product = {
  id: string;
  categoryId: string; // must match a Category.id
  name: string;
  price: number; // in rupees; the ₹ symbol is added in the UI
  quantity: string;
  image: string;
};
```

- **Type** describes the shape an object must have.
- `categoryId` links each product to its category.

## Test scenarios

| #   | Scenario              | Expected result                                                       |
| --- | --------------------- | --------------------------------------------------------------------- |
| 1   | Open the app          | Home shows header, search box, and category grid                      |
| 2   | Type in search        | "Searching for: ..." appears                                          |
| 3   | Type only spaces      | Preview stays hidden                                                  |
| 4   | Tap Clear             | Search text and preview disappear                                     |
| 5   | Tap a category        | Screen opens with that category's name and products                   |
| 6   | Products per category | Each category shows only its own products                             |
| 7   | Tap ADD               | Alert names the product; no cart is created                           |
| 8   | Back button           | Returns to Home                                                       |
| 9   | Switch tabs           | Home and Explore both work                                            |
| 10  | Empty category        | "No products yet" appears (tested by temporarily filtering to none)   |
| 11  | Invalid category id   | "Category not found" appears (tested by temporarily sending id `999`) |

## Screenshots

| Home                               | Category                                   | Empty category                                | Not found                                    |
| ---------------------------------- | ------------------------------------------ | --------------------------------------------- | -------------------------------------------- |
| ![Home](docs/screenshots/home.png) | ![Category](docs/screenshots/category.png) | ![Empty](docs/screenshots/empty_category.png) | ![Not found](docs/screenshots/not_found.png) |

## Scope

Not included, by design: login, backend or API calls, database, persistent storage, cart, checkout, and payments.
