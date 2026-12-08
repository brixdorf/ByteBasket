-- Categories (from the app's existing data)
insert into public.category (name, image) values
  ('Stationery', 'https://images.unsplash.com/photo-1654931800100-2ecf6eee7c64'),
  ('Snacks', 'https://images.unsplash.com/photo-1620663858647-89b695e62d45'),
  ('Study Gear', 'https://images.unsplash.com/photo-1535982330050-f1c2fb79ff78'),
  ('Bottles', 'https://images.unsplash.com/photo-1624469786827-13be4e09a992'),
  ('Room Essentials', 'https://images.unsplash.com/photo-1769836215168-2c90327d786d');

-- Products (category_id looked up by name)
insert into public.products (name, image, quantity, price, category_id)
select v.name, v.image, v.quantity, v.price, c.id
from (values
  ('A5 Ruled Notebook', 'https://images.unsplash.com/photo-1651761409007-0395097c269d', '1 pack of 3', 120.00, 'Stationery'),
  ('Gel Pen Set', 'https://images.unsplash.com/photo-1759729880000-bd54465328b7', '1 set of 5', 180.00, 'Stationery'),
  ('Roasted Peanuts', 'https://images.unsplash.com/photo-1575399872095-9363bf262e64', '200 g pouch', 60.00, 'Snacks'),
  ('Granola Bars', 'https://images.unsplash.com/photo-1633360821154-1935fb5671e6', '6 bars', 150.00, 'Snacks'),
  ('Highlighter Pack', 'https://images.unsplash.com/photo-1771868035704-4f0235c9083a', '4 colours', 110.00, 'Study Gear'),
  ('Scientific Calculator', 'https://images.unsplash.com/photo-1711344397160-b23d5deaa012', '1 unit', 899.00, 'Study Gear'),
  ('Steel Water Bottle', 'https://images.unsplash.com/photo-1664714628878-9d2aa898b9e3', '750 ml', 499.00, 'Bottles'),
  ('Insulated Tumbler', 'https://images.unsplash.com/photo-1642698043660-a3827ca09337', '500 ml', 650.00, 'Bottles'),
  ('LED Desk Lamp', 'https://images.unsplash.com/photo-1570974802254-4b0ad1a755f5', '1 unit', 730.00, 'Room Essentials'),
  ('Extension Board', 'https://images.unsplash.com/photo-1630314845863-8713669311cf', '4 sockets', 399.00, 'Room Essentials'),
  -- new products to reach 15 with odd counts
  ('Sticky Notes', 'https://images.unsplash.com/photo-1654931800100-2ecf6eee7c64', '100 sheets', 75.00, 'Stationery'), -- new
  ('Index Cards', 'https://images.unsplash.com/photo-1535982330050-f1c2fb79ff78', '100 cards', 90.00, 'Study Gear'), -- new
  ('Trail Mix', 'https://images.unsplash.com/photo-1620663858647-89b695e62d45', '250 g pack', 210.00, 'Snacks'), -- new
  ('Water Bottle Cap Set', 'https://images.unsplash.com/photo-1624469786827-13be4e09a992', '2 caps', 80.00, 'Bottles'), -- new
  ('Desk Organiser', 'https://images.unsplash.com/photo-1769836215168-2c90327d786d', '1 unit', 340.00, 'Room Essentials') -- new
) as v(name, image, quantity, price, category_name)
join public.category c on c.name = v.category_name;