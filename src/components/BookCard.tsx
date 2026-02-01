
import React from 'react';
import { type Book, Page } from '../../types';

interface BookCardProps {
  book: Book;
  onNavigate: (page: Page, id: string) => void;
  onAddToCart: (book: Book) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onNavigate, onAddToCart }) => {
  return (
    <div className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-100 overflow-hidden flex flex-col">
      <div className="relative aspect-[2/3] overflow-hidden cursor-pointer" onClick={() => onNavigate(Page.PRODUCT_DETAIL, book.id)}>
        <img
          src={book.image}
          alt={book.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {book.discount > 0 && (
          <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
            -{book.discount}%
          </span>
        )}
        {book.isNew && (
          <span className="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded">
            NEW
          </span>
        )}
      </div>

      <div className="p-4 flex-grow flex flex-col">
        <div className="flex-grow">
          <p className="text-xs text-indigo-600 font-semibold mb-1 uppercase tracking-wider">{book.category}</p>
          <h3
            className="font-bold text-gray-800 line-clamp-2 mb-1 hover:text-indigo-600 cursor-pointer"
            onClick={() => onNavigate(Page.PRODUCT_DETAIL, book.id)}
          >
            {book.title}
          </h3>
          <p className="text-sm text-gray-500 mb-2">{book.author}</p>
        </div>

        <div className="flex items-center mb-3">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className={`w-4 h-4 ${i < Math.floor(book.rating) ? 'fill-current' : 'text-gray-300'}`} viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
            ))}
          </div>
          <span className="text-xs text-gray-400 ml-1">({book.rating})</span>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <div>
            <span className="text-lg font-bold text-gray-900">{book.price.toLocaleString()}đ</span>
            {book.discount > 0 && (
              <p className="text-xs text-gray-400 line-through">{book.originalPrice.toLocaleString()}đ</p>
            )}
          </div>
          <button
            onClick={() => onAddToCart(book)}
            className="p-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-600 hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
