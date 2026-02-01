import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

const Wishlist: React.FC = () => {
  const { wishlist, toggleWishlist, addToCart } = useShop();
  const navigate = useNavigate();

  if (wishlist.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="text-8xl mb-6">💖</div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Danh sách yêu thích trống</h2>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">Tìm thấy cuốn sách bạn thích? Thêm nó vào danh sách yêu thích để lưu lại!</p>
        <Link
          to="/books"
          className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors inline-block"
        >
          Khám Phá Sách
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Danh sách yêu thích của tôi</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {wishlist.map(book => (
          <div key={book.id} className="relative group">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all group-hover:shadow-md">
              <div className="relative aspect-[2/3] overflow-hidden cursor-pointer" onClick={() => navigate(`/books/${book.id}`)}>
                <img src={book.image} alt={book.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                <button
                  onClick={(e) => { e.stopPropagation(); toggleWishlist(book); }}
                  className="absolute top-2 right-2 p-2 bg-white/90 backdrop-blur rounded-full text-red-500 shadow-sm hover:bg-red-500 hover:text-white transition-all"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>
              <div className="p-4 space-y-3">
                <Link to={`/books/${book.id}`} className="block">
                  <h3 className="font-bold text-gray-900 truncate hover:text-indigo-600">{book.title}</h3>
                </Link>
                <p className="text-lg font-bold text-indigo-600">{book.price.toLocaleString()}đ</p>
                <button
                  onClick={() => addToCart(book)}
                  className="w-full bg-indigo-50 text-indigo-600 font-bold py-2 rounded-lg hover:bg-indigo-600 hover:text-white transition-all"
                >
                  Thêm vào giỏ
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
