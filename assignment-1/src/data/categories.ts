export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: '1',
    name: 'Stationery',
    image: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600',
  },
  {
    id: '2',
    name: 'Study Gear',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600',
  },
  {
    id: '3',
    name: 'Late-Night Snacks',
    image: 'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?w=600',
  },
  {
    id: '4',
    name: 'Bottles & Mugs',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600',
  },
  {
    id: '5',
    name: 'Room Essentials',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600',
  },
  // Has no products on purpose, so the empty state can be seen in the app.
  {
    id: '6',
    name: 'Club Merch',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=600',
  },
];
