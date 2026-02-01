import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

const Checkout: React.FC = () => {
  const { cart, clearCart } = useShop();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: 'Hanoi',
    note: ''
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, send to API
    clearCart();
    navigate('/order-success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Form */}
        <div className="flex-grow space-y-8">
          <h1 className="text-3xl font-bold text-gray-900">Thông Tin Vận Chuyển</h1>

          <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Họ và Tên</label>
                <input
                  required
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="ví dụ: Nguyễn Văn A"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Địa chỉ Email</label>
                <input
                  required
                  type="email"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="email@example.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Số Điện Thoại</label>
                <input
                  required
                  type="tel"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="09xx xxx xxx"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Tỉnh / Thành phố</label>
                <select
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={formData.city}
                  onChange={e => setFormData({ ...formData, city: e.target.value })}
                >
                  <option>Hà Nội</option>
                  <option>Hồ Chí Minh</option>
                  <option>Đà Nẵng</option>
                  <option>Khác</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Địa chỉ cụ thể</label>
              <textarea
                required
                rows={3}
                value={formData.address}
                onChange={e => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                placeholder="Tên đường, Quận/Huyện, Số nhà..."
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Ghi chú đơn hàng (Tùy chọn)</label>
              <textarea
                rows={2}
                value={formData.note}
                onChange={e => setFormData({ ...formData, note: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                placeholder="Hướng dẫn đặc biệt khi giao hàng..."
              />
            </div>
          </form>

          <div className="space-y-6 pt-8 border-t border-gray-100">
            <h3 className="text-xl font-bold text-gray-900">Phương Thức Thanh Toán</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border-2 border-indigo-600 bg-indigo-50 p-6 rounded-2xl cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-indigo-900">COD (Thanh toán khi nhận hàng)</span>
                  <div className="w-5 h-5 rounded-full border-4 border-indigo-600 bg-white"></div>
                </div>
                <p className="text-sm text-indigo-700">Thanh toán tiền mặt khi bạn nhận sách.</p>
              </div>
              <div className="border border-gray-200 p-6 rounded-2xl cursor-not-allowed opacity-50">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-gray-400">Thẻ Tín Dụng / Ngân Hàng</span>
                  <div className="w-5 h-5 rounded-full border-2 border-gray-200 bg-white"></div>
                </div>
                <p className="text-sm text-gray-400">Sắp ra mắt...</p>
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary Summary */}
        <aside className="lg:w-96">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-24 space-y-6">
            <h3 className="text-xl font-bold text-gray-900">Tóm Tắt Đơn Hàng</h3>
            <div className="max-h-60 overflow-y-auto space-y-4 pr-2">
              {cart.map(item => (
                <div key={item.id} className="flex gap-4">
                  <img src={item.image} className="w-12 h-16 object-cover rounded-lg shadow-sm" />
                  <div className="flex-grow min-w-0">
                    <p className="text-sm font-bold text-gray-900 truncate">{item.title}</p>
                    <p className="text-xs text-gray-500">SL: {item.quantity}</p>
                    <p className="text-xs font-bold text-indigo-600">{(item.price * item.quantity).toLocaleString()}đ</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-gray-100 space-y-3">
              <div className="flex justify-between text-gray-600">
                <span>Tạm tính</span>
                <span>{total.toLocaleString()}đ</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Vận chuyển</span>
                <span className="text-green-600">MIỄN PHÍ</span>
              </div>
              <div className="pt-3 border-t border-gray-100 flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900">Tổng cộng</span>
                <span className="text-2xl font-black text-indigo-600">{total.toLocaleString()}đ</span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all"
            >
              Hoàn Tất Đặt Hàng
            </button>
            <p className="text-xs text-center text-gray-400">Bằng cách nhấp vào nút trên, bạn đồng ý với các điều khoản và điều kiện của chúng tôi.</p>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
