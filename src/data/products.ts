export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  {
    id: "p1",
    categoryId: "stationery",
    name: "A5 Ruled Notebook",
    price: 120,
    quantity: "1 pack of 3",
    image: "https://images.unsplash.com/photo-1651761409007-0395097c269d",
  },
  {
    id: "p2",
    categoryId: "stationery",
    name: "Gel Pen Set",
    price: 180,
    quantity: "1 set of 5",
    image: "https://images.unsplash.com/photo-1759729880000-bd54465328b7",
  },
  {
    id: "p3",
    categoryId: "snacks",
    name: "Roasted Peanuts",
    price: 60,
    quantity: "200 g pouch",
    image: "https://images.unsplash.com/photo-1575399872095-9363bf262e64",
  },
  {
    id: "p4",
    categoryId: "snacks",
    name: "Granola Bars",
    price: 150,
    quantity: "6 bars",
    image: "https://images.unsplash.com/photo-1633360821154-1935fb5671e6",
  },
  {
    id: "p5",
    categoryId: "study-gear",
    name: "Highlighter Pack",
    price: 110,
    quantity: "4 colours",
    image: "https://images.unsplash.com/photo-1771868035704-4f0235c9083a",
  },
  {
    id: "p6",
    categoryId: "study-gear",
    name: "Scientific Calculator",
    price: 899,
    quantity: "1 unit",
    image: "https://images.unsplash.com/photo-1711344397160-b23d5deaa012",
  },
  {
    id: "p7",
    categoryId: "bottles",
    name: "Steel Water Bottle",
    price: 499,
    quantity: "750 ml",
    image: "https://images.unsplash.com/photo-1664714628878-9d2aa898b9e3",
  },
  {
    id: "p8",
    categoryId: "bottles",
    name: "Insulated Tumbler",
    price: 650,
    quantity: "500 ml",
    image: "https://images.unsplash.com/photo-1642698043660-a3827ca09337",
  },
  {
    id: "p9",
    categoryId: "room-essentials",
    name: "LED Desk Lamp",
    price: 730,
    quantity: "1 unit",
    image: "https://images.unsplash.com/photo-1570974802254-4b0ad1a755f5",
  },
  {
    id: "p10",
    categoryId: "room-essentials",
    name: "Extension Board",
    price: 399,
    quantity: "4 sockets",
    image: "https://images.unsplash.com/photo-1630314845863-8713669311cf",
  },
];
