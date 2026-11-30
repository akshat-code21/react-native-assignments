export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: '1',
    name: 'Stationery',
    image: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=400',
  },
  {
    id: '2',
    name: 'Study Gear',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400',
  },
  {
    id: '3',
    name: 'Late-Night Snacks',
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400',
  },
  {
    id: '4',
    name: 'Bottles & Mugs',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
  },
  {
    id: '5',
    name: 'Room Essentials',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400',
  },
  // Has no products on purpose, so the empty state can be seen in the app.
  {
    id: '6',
    name: 'Club Merch',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=400',
  },
];
