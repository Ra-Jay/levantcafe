export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: 'coffee' | 'pastry' | 'refresher';
}

export interface Review {
  id: string;
  author: string;
  text: string;
  rating: number;
}
