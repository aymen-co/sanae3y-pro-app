import { cat_carpenter, cat_plumbing, cat_store, cat_ac, cat_electrician, cat_painter, cat_ceramic, cat_blacksmith } from '../assets/images';

export type Category = { id: string; label: string; image: string; minPrice: number };

export const categories: Category[] = [
  { id: 'carpenter', label: 'نجار', image: cat_carpenter, minPrice: 100 },
  { id: 'plumbing', label: 'سباكة', image: cat_plumbing, minPrice: 100 },
  { id: 'store', label: 'محلات', image: cat_store, minPrice: 0 },
  { id: 'ac', label: 'تكييفات', image: cat_ac, minPrice: 150 },
  { id: 'electrician', label: 'كهربائي', image: cat_electrician, minPrice: 100 },
  { id: 'painter', label: 'دهان', image: cat_painter, minPrice: 120 },
  { id: 'ceramic', label: 'سيراميك', image: cat_ceramic, minPrice: 120 },
  { id: 'blacksmith', label: 'حداد', image: cat_blacksmith, minPrice: 100 },
];
