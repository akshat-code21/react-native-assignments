export type Product = {
  id: string;
  categoryId: string; // matches a Category id
  name: string;
  price: number; // rupees, the UI adds the currency symbol
  quantity: string; // pack size, not a cart count
  image: string;
};

export const products: Product[] = [
  // Stationery
  {
    id: 'p1',
    categoryId: '1',
    name: 'Spiral Lecture Notebook',
    price: 85,
    quantity: '200 pages',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400',
  },
  {
    id: 'p2',
    categoryId: '1',
    name: 'Ballpoint Pen',
    price: 40,
    quantity: '1 piece',
    image: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=400',
  },
  {
    id: 'p3',
    categoryId: '1',
    name: 'Colour Pencils for Diagrams',
    price: 120,
    quantity: 'Pack of 12',
    image: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400',
  },

  // Study Gear
  {
    id: 'p4',
    categoryId: '2',
    name: 'Wireless Headphones',
    price: 1499,
    quantity: '1 piece',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
  },
  {
    id: 'p5',
    categoryId: '2',
    name: 'Reading Lamp',
    price: 799,
    quantity: '1 piece',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
  },
  {
    id: 'p6',
    categoryId: '2',
    name: 'Desk Calculator',
    price: 350,
    quantity: '1 piece',
    image: 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=400',
  },
  {
    id: 'p7',
    categoryId: '2',
    name: 'Everyday Campus Backpack',
    price: 1199,
    quantity: '20 L',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
  },

  // Late-Night Snacks
  {
    id: 'p8',
    categoryId: '3',
    name: 'Choco Chip Cookies',
    price: 60,
    quantity: '150 g',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400',
  },
  {
    id: 'p9',
    categoryId: '3',
    name: 'Roasted Almonds',
    price: 180,
    quantity: '200 g',
    image: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=400',
  },
  {
    id: 'p10',
    categoryId: '3',
    name: 'Salted Popcorn',
    price: 45,
    quantity: '80 g',
    image: 'https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=400',
  },

  // Bottles & Mugs
  {
    id: 'p11',
    categoryId: '4',
    name: 'Insulated Steel Bottle',
    price: 649,
    quantity: '750 ml',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
  },
  {
    id: 'p12',
    categoryId: '4',
    name: 'Ceramic Coffee Mug',
    price: 199,
    quantity: '300 ml',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400',
  },

  // Room Essentials
  {
    id: 'p13',
    categoryId: '5',
    name: 'Soft Sleeping Pillow',
    price: 399,
    quantity: '1 piece',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400',
  },
  {
    id: 'p14',
    categoryId: '5',
    name: 'Silent Wall Clock',
    price: 449,
    quantity: '1 piece',
    image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=400',
  },
  {
    id: 'p15',
    categoryId: '5',
    name: 'Laundry Basket',
    price: 329,
    quantity: '40 L',
    image: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=400',
  },
  {
    id: 'p16',
    categoryId: '5',
    name: 'Desk Succulent Plant',
    price: 149,
    quantity: '1 pot',
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400',
  },
];
