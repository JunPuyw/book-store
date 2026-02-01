import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { BOOKS } from '../../mockData';

const ProductDetail: React.FC = () => {
  const { addToCart, toggleWishlist, wishlist } = useShop();

  const { id } = useParams<{ id: string }>();
  // Use loose equality for safety if IDs are numbers in string
  const book = BOOKS.find(b => b.id == id);
  const [quantity, setQuantity] = useState(1);

  if (!book) {
    return <div className="text-center py-12">Không tìm thấy sách</div>;
  }

  const isInWishlist = wishlist.some(b => b.id === book.id);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex flex-col lg:flex-row">
          {/* Gallery */}
          <div className="lg:w-1/2 p-8 bg-gray-50 flex items-center justify-center">
            <div className="relative group max-w-sm w-full">
              <img
                src={book.image}
                alt={book.title}
                className="w-full h-auto rounded-2xl shadow-2xl transition-transform duration-500 group-hover:scale-105"
              />
              {book.discount > 0 && (
                <div className="absolute top-4 left-4 bg-red-500 text-white font-bold px-4 py-2 rounded-full shadow-lg">
                  GIẢM -{book.discount}%
                </div>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="lg:w-1/2 p-8 lg:p-12 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 bg-indigo-100 text-indigo-600 text-xs font-bold rounded-full uppercase tracking-widest">{book.category}</span>
                <div className="flex items-center text-yellow-400">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  <span className="text-gray-700 ml-1 font-bold">{book.rating}</span>
                </div>
              </div>
              <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight">{book.title}</h1>
              <p className="text-xl text-gray-500">Tác giả: <span className="font-semibold text-gray-900 underline underline-offset-4 decoration-indigo-200">{book.author}</span></p>
            </div>

            <div className="p-6 bg-indigo-50 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-sm text-indigo-600 font-semibold mb-1">Giá bán</p>
                <div className="flex items-baseline space-x-3">
                  <span className="text-3xl font-bold text-gray-900">{book.price.toLocaleString()}đ</span>
                  {book.discount > 0 && (
                    <span className="text-lg text-gray-400 line-through">{book.originalPrice.toLocaleString()}đ</span>
                  )}
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-green-600 font-bold">Còn hàng</p>
                <p className="text-xs text-gray-500">Sẵn sàng giao hàng</p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900">Mô tả</h3>
              <p className="text-gray-600 leading-relaxed italic border-l-4 border-indigo-200 pl-4">
                "{book.description} Cuốn sách được biên soạn công phu này bao gồm các chủ đề thiết yếu và cung cấp những hiểu biết sâu sắc phù hợp cho cả người mới bắt đầu và các chuyên gia trong lĩnh vực này. Một cuốn sách không thể bỏ qua cho bất kỳ ai muốn mở rộng tầm nhìn của mình."
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-white">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-4 hover:bg-gray-50 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4" /></svg>
                </button>
                <span className="px-6 font-bold text-gray-900">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="p-4 hover:bg-gray-50 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                </button>
              </div>

              <button
                onClick={() => addToCart(book)}
                className="flex-grow bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                <span>Thêm vào giỏ</span>
              </button>

              <button
                onClick={() => toggleWishlist(book)}
                className={`p-4 rounded-xl border transition-all ${isInWishlist ? 'bg-red-50 border-red-200 text-red-500' : 'bg-white border-gray-200 text-gray-400 hover:text-red-500'}`}
              >
                <svg className="w-6 h-6" fill={isInWishlist ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
