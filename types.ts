
export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  price: number;
  originalPrice: number;
  discount: number;
  image: string;
  rating: number;
  description: string;
  isNew?: boolean;
}

export interface CartItem extends Book {
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  email: string;
  address: string;
  items: CartItem[];
  totalAmount: number;
  status: 'Pending' | 'Confirmed' | 'Shipping' | 'Completed';
  createdAt: string;
}

export const Page = {
  HOME: 'HOME',
  PRODUCT_LIST: 'PRODUCT_LIST',
  PRODUCT_DETAIL: 'PRODUCT_DETAIL',
  CART: 'CART',
  CHECKOUT: 'CHECKOUT',
  ORDER_SUCCESS: 'ORDER_SUCCESS',
  ABOUT: 'ABOUT',
  CONTACT: 'CONTACT',
  FAQ: 'FAQ',
  WISHLIST: 'WISHLIST',
  ADMIN_DASHBOARD: 'ADMIN_DASHBOARD',
  ADMIN_PRODUCTS: 'ADMIN_PRODUCTS',
  ERROR_404: 'ERROR_404'
} as const;

export type Page = (typeof Page)[keyof typeof Page];
