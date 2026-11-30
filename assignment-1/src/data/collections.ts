export type Collection = {
  id: string;
  categoryId: string; // the category this collection opens
  title: string;
  description: string;
  image: string;
};

export const collections: Collection[] = [
  {
    id: 'c1',
    categoryId: '1',
    title: 'Exam week',
    description: 'Notebooks, pens and pencils',
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800',
  },
  {
    id: 'c2',
    categoryId: '2',
    title: 'Your study desk',
    description: 'Headphones, a lamp and a calculator',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800',
  },
  {
    id: 'c3',
    categoryId: '5',
    title: 'Moving in',
    description: 'The basics for a new hostel room',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800',
  },
  {
    id: 'c4',
    categoryId: '4',
    title: 'Between lectures',
    description: 'A bottle for class, a mug for coffee',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800',
  },
];
