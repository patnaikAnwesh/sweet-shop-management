export interface Sweet {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  description?: string;
  imageUrl?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export type SweetCategory = 
  | 'Chocolate'
  | 'Gummies'
  | 'Hard Candy'
  | 'Caramels'
  | 'Lollipops'
  | 'Mints';

export const SWEET_CATEGORIES: SweetCategory[] = [
  'Chocolate',
  'Gummies',
  'Hard Candy',
  'Caramels',
  'Lollipops',
  'Mints',
];
