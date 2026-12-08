# CampusStore Data API tests (A8)

These tests check the public read-only API for the `category` and `products` tables. They use the project's publishable key, never a secret or service-role key.

**Redaction:** The project URL and keys are replaced with `REDACTED`.

## Setup

- Base URL: `https://REDACTED.supabase.co/rest/v1/`
- Headers on every request:
  - `apikey: REDACTED` (publishable key)
  - `Authorization: Bearer REDACTED` (same publishable key)

## Permission check (SQL Editor)

`has_table_privilege` was run for the `anon` and `authenticated` roles on both tables:

| Privilege                        | Result                            |
| -------------------------------- | --------------------------------- |
| SELECT                           | allowed (both roles, both tables) |
| INSERT, UPDATE, DELETE, TRUNCATE | denied (both roles, both tables)  |

## Read tests

| #   | Request                                           | Expected                        | Result                                                                                                       |
| --- | ------------------------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 1   | `GET /category?select=*`                          | 5 categories                    | 5 rows returned, HTTP status: `___`                                                                          |
| 2   | `GET /products?select=*`                          | 15 products                     | 15 rows returned, HTTP status: `___`                                                                         |
| 3   | `GET /products?select=*&category_id=eq.3`         | Only Snacks products            | 3 rows returned (Roasted Peanuts, Granola Bars, Trail Mix), HTTP status: `___`                               |
| 4   | `GET /products?select=name,price&order=price.asc` | Sorted by price, cheapest first | 15 rows returned, lowest is Roasted Peanuts (60), highest is Scientific Calculator (899), HTTP status: `___` |

### Sample response (excerpt, category)

```json
[
  {
    "id": 2,
    "name": "Stationery",
    "image": "https://images.unsplash.com/...",
    "created_at": "2026-12-08T19:11:48Z"
  },
  {
    "id": 3,
    "name": "Snacks",
    "image": "https://images.unsplash.com/...",
    "created_at": "2026-12-08T19:11:48Z"
  }
]
```

Category IDs start at 2 because identity values are not reused after the earlier test insert and delete. This is normal.

### Sample response (excerpt, products filtered by category)

```json
[
  { "id": 5, "name": "Roasted Peanuts", "price": 60, "category_id": 3 },
  { "id": 6, "name": "Granola Bars", "price": 150, "category_id": 3 },
  { "id": 15, "name": "Trail Mix", "price": 210, "category_id": 3 }
]
```

## Write test (must be denied)

| #   | Request                                             | Expected            | Result                     |
| --- | --------------------------------------------------- | ------------------- | -------------------------- |
| 5   | `PATCH /products?id=eq.12` with body `{"price": 1}` | Denied (401 or 403) | Denied, HTTP status: `___` |

### Denied response

```json
{
  "code": "42501",
  "details": null,
  "hint": "...",
  "message": "permission denied for table products"
}
```

Error code `42501` is PostgreSQL's "insufficient privilege" error. The API returned it because the guest key has no UPDATE permission.

### Price check after the denied write (SQL Editor)

```sql
select id, name, price from public.products where id = 12;
```

Expected: `price = 399` (Extension Board). The price-sorted read in test 4 also shows Extension Board at 399, so the value was unchanged.

## What this shows

- **Table exposure:** the Data API serves both tables, so the app can reach them.
- **Grants (table permissions):** `anon` and `authenticated` have SELECT only. The database itself rejects writes, even before row rules are checked.
- **RLS policies (row rules):** the two SELECT policies allow reading all rows. RLS stays on, so no write policies exist.
- **Publishable key:** safe in the app because it can only read. A leaked publishable key cannot change prices.

## Security notes

- The denied-write error hint suggests granting UPDATE. Do not follow that advice. Keeping the denial is the point of this test.
- No secret, service-role, or database password was used or saved.
