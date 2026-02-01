
import React, { useState, useMemo } from 'react';
import { Page,type Book } from '../../types';
import { BOOKS, CATEGORIES } from '../../mockData';
import BookCard from '../components/BookCard';

interface ProductListProps {
  onNavigate: (page: Page, id?: string) => void;
  onAddToCart: (book: Book) => void;
}

const ProductList: React.FC<ProductListProps> = ({ onNavigate, onAddToCart }) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('Newest');

  const filteredBooks = useMemo(() => {
    return BOOKS.filter(book => {
      const matchSearch = book.title.toLowerCase().includes(search.toLowerCase()) || 
                          book.author.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === 'All' || book.category === category;
      return matchSearch && matchCategory;
    }).sort((a, b) => {
      if (sort === 'Price Low-High') return a.price - b.price;
      if (sort === 'Price High-Low') return b.price - a.price;
      if (sort === 'Discount') return b.discount - a.discount;
      return 0; // Default: Newest
    });
  }, [search, category, sort]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Our Collection</h1>
          <p className="text-gray-500">Showing {filteredBooks.length} results</p>
        </div>

        <div className="w-full md:w-96">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search by title or author..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-sm"
            />
            <svg className="w-6 h-6 absolute left-4 top-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 space-y-6">
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Categories</h3>
            <div className="space-y-2">
              <button 
                onClick={() => setCategory('All')}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${category === 'All' ? 'bg-indigo-600 text-white font-medium' : 'text-gray-600 hover:bg-indigo-50'}`}
              >
                All Categories
              </button>
              {CATEGORIES.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${category === cat ? 'bg-indigo-600 text-white font-medium' : 'text-gray-600 hover:bg-indigo-50'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Sort By</h3>
            <select 
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option>Newest</option>
              <option>Price Low-High</option>
              <option>Price High-Low</option>
              <option>Discount</option>
            </select>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-grow">
          {filteredBooks.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredBooks.map(book => (
                <BookCard key={book.id} book={book} onNavigate={onNavigate} onAddToCart={onAddToCart} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center">
              <div className="text-5xl mb-4">📚</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No books found</h3>
              <p className="text-gray-500">Try adjusting your search or filters to find what you're looking for.</p>
              <button 
                onClick={() => { setSearch(''); setCategory('All'); }}
                className="mt-6 text-indigo-600 font-semibold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
