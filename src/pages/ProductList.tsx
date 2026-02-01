import React, { useState, useMemo } from 'react';
import { useShop } from '../context/ShopContext';
import { BOOKS, CATEGORIES } from '../../mockData';
import BookCard from '../components/BookCard';

const ProductList: React.FC = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  // Initialize sort with Vietnamese value 'Mới nhất' to match the options below
  const [sort, setSort] = useState('Mới nhất');
  const { addToCart } = useShop();

  const filteredBooks = useMemo(() => {
    return BOOKS.filter(book => {
      const matchSearch = book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === 'All' || book.category === category;
      return matchSearch && matchCategory;
    }).sort((a, b) => {
      if (sort === 'Giá Thấp-Cao') return a.price - b.price;
      if (sort === 'Giá Cao-Thấp') return b.price - a.price;
      if (sort === 'Giảm giá') return b.discount - a.discount;
      return 0; // Default: Mới nhất
    });
  }, [search, category, sort]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Bộ Sưu Tập</h1>
          <p className="text-gray-500">Hiển thị {filteredBooks.length} kết quả</p>
        </div>

        <div className="w-full md:w-96">
          <div className="relative">
            <input
              type="text"
              placeholder="Tìm kiếm theo tên sách hoặc tác giả..."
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
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Danh Mục</h3>
            <div className="space-y-2">
              <button
                onClick={() => setCategory('All')}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${category === 'All' ? 'bg-indigo-600 text-white font-medium' : 'text-gray-600 hover:bg-indigo-50'}`}
              >
                Tất cả danh mục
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
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Sắp xếp</h3>
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option>Mới nhất</option>
              <option>Giá Thấp-Cao</option>
              <option>Giá Cao-Thấp</option>
              <option>Giảm giá</option>
            </select>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-grow">
          {filteredBooks.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredBooks.map(book => (
                <BookCard key={book.id} book={book} onAddToCart={addToCart} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center">
              <div className="text-5xl mb-4">📚</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Không tìm thấy sách</h3>
              <p className="text-gray-500">Hãy thử điều chỉnh tìm kiếm hoặc bộ lọc để tìm cuốn sách bạn muốn.</p>
              <button
                onClick={() => { setSearch(''); setCategory('All'); }}
                className="mt-6 text-indigo-600 font-semibold hover:underline"
              >
                Xóa bộ lọc
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
