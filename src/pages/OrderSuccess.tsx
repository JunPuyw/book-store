import React from 'react';
import { Link } from 'react-router-dom';

const OrderSuccess: React.FC = () => {
  const [orderId] = React.useState(() => Math.floor(Math.random() * 9000) + 1000);

  return (
    <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col items-center text-center">
      <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-8 animate-bounce">
        <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
      </div>
      <h1 className="text-4xl font-black text-gray-900 mb-4">Đặt Hàng Thành Công!</h1>
      <p className="text-lg text-gray-500 mb-12 max-w-2xl">
        Cảm ơn bạn đã mua hàng! Đơn hàng <span className="text-indigo-600 font-bold">#ORD-{orderId}</span> của bạn đã được nhận và đang được xử lý.
      </p>

      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm w-full max-w-lg mb-12 text-left space-y-4">
        <h3 className="font-bold text-gray-900 border-b pb-4">Bước Tiếp Theo?</h3>
        <div className="flex gap-4">
          <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex-shrink-0 flex items-center justify-center font-bold">1</div>
          <p className="text-gray-600">Bạn sẽ nhận được email xác nhận đơn hàng với đầy đủ chi tiết.</p>
        </div>
        <div className="flex gap-4">
          <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex-shrink-0 flex items-center justify-center font-bold">2</div>
          <p className="text-gray-600">Nhân viên của chúng tôi sẽ xác nhận đơn hàng và chuẩn bị sách để giao.</p>
        </div>
        <div className="flex gap-4">
          <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex-shrink-0 flex items-center justify-center font-bold">3</div>
          <p className="text-gray-600">Sau khi gửi đi, bạn sẽ nhận được mã vận đơn qua SMS.</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          to="/books"
          className="bg-indigo-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg text-center"
        >
          Tiếp Tục Mua Sách
        </Link>
        <Link
          to="/"
          className="bg-white border border-gray-200 text-gray-600 px-10 py-4 rounded-xl font-bold hover:bg-gray-50 transition-all text-center"
        >
          Về Trang Chủ
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccess;
