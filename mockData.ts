
import type { Book, Order } from './types';

export const BOOKS: Book[] = [
  {
    id: '1',
    title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
    author: 'Robert C. Martin',
    category: 'Technology',
    price: 450000,
    originalPrice: 500000,
    discount: 10,
    image: 'https://picsum.photos/seed/code/400/600',
    rating: 4.8,
    description: 'Even bad code can function. But if code isn’t clean, it can bring a development organization to its knees.',
    isNew: true
  },
  {
    id: '2',
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt, David Thomas',
    category: 'Technology',
    price: 520000,
    originalPrice: 600000,
    discount: 15,
    image: 'https://picsum.photos/seed/prog/400/600',
    rating: 4.9,
    description: 'One of the most significant books in software development.',
    isNew: false
  },
  {
    id: '3',
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Self-Help',
    price: 180000,
    originalPrice: 220000,
    discount: 18,
    image: 'https://picsum.photos/seed/habits/400/600',
    rating: 4.7,
    description: 'No matter your goals, Atomic Habits offers a proven framework for improving every day.',
    isNew: true
  },
  {
    id: '4',
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    category: 'Finance',
    price: 150000,
    originalPrice: 150000,
    discount: 0,
    image: 'https://picsum.photos/seed/money/400/600',
    rating: 4.6,
    description: 'Doing well with money isn’t necessarily about what you know. It’s about how you behave.',
    isNew: false
  },
  {
    id: '5',
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    category: 'History',
    price: 280000,
    originalPrice: 350000,
    discount: 20,
    image: 'https://picsum.photos/seed/sapiens/400/600',
    rating: 4.8,
    description: 'Yuval Noah Harari spans the whole of human history, from the very first humans to walk the earth.',
    isNew: false
  }
];

export const CATEGORIES = ['Technology', 'Self-Help', 'Finance', 'History', 'Fiction'];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-1024',
    customerName: 'Nguyen Van A',
    email: 'nva@example.com',
    address: '123 District 1, HCMC',
    items: [{ ...BOOKS[0], quantity: 1 }],
    totalAmount: 450000,
    status: 'Pending',
    createdAt: '2023-10-27 14:30'
  },
  {
    id: 'ORD-1025',
    customerName: 'Tran Thi B',
    email: 'ttb@example.com',
    address: '456 Hoan Kiem, Hanoi',
    items: [{ ...BOOKS[2], quantity: 2 }],
    totalAmount: 360000,
    status: 'Confirmed',
    createdAt: '2023-10-26 09:15'
  }
];
