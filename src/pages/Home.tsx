import React from 'react';
import { Link } from 'react-router-dom';
import { BOOKS } from '../../mockData';
import { useShop } from '../context/ShopContext';
import BookCard from '../components/BookCard';

const Home: React.FC = () => {
  const featured = BOOKS.slice(0, 4);
  const { addToCart } = useShop();

  return (
    <div className="space-y-12 pb-20">
      {/* Hero Section */}
      <section className="relative bg-indigo-900 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="flex-1 space-y-6 text-center lg:text-left">
            <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight">
              Nuôi Dưỡng Tâm Hồn Với <br /><span className="text-indigo-400">Kiến Thức & Câu Chuyện</span>
            </h1>
            <p className="text-lg text-indigo-100 max-w-xl mx-auto lg:mx-0">
              Khám phá bộ sưu tập sách bán chạy nhất, tác phẩm kinh điển và các tựa sách học thuật được tuyển chọn kỹ lưỡng cho những người yêu sách và học tập suốt đời.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                to="/books"
                className="bg-indigo-500 hover:bg-indigo-400 px-8 py-3 rounded-xl font-bold transition-all shadow-lg text-center"
              >
                Khám Phá Sách
              </Link>
              <Link
                to="/about"
                className="bg-white/10 hover:bg-white/20 border border-white/30 px-8 py-3 rounded-xl font-bold transition-all text-center"
              >
                Tìm Hiểu Thêm
              </Link>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="grid grid-cols-2 gap-4">
              <img src="https://picsum.photos/seed/book1/300/450" className="rounded-2xl shadow-2xl transform hover:-rotate-3 transition-transform" />
              <img src="https://picsum.photos/seed/book2/300/450" className="rounded-2xl shadow-2xl translate-y-8 transform hover:rotate-3 transition-transform" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Sách Nổi Bật</h2>
            <p className="text-gray-500">Những tựa sách được chọn lọc mà mọi người đang đọc.</p>
          </div>
          <Link
            to="/books"
            className="text-indigo-600 font-semibold hover:underline hidden sm:block"
          >
            Xem tất cả sách →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map(book => (
            <BookCard key={book.id} book={book} onAddToCart={addToCart} />
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white py-16 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: '🚚', title: 'Miễn Phí Vận Chuyển', desc: 'Cho đơn hàng trên 500.000đ. Đảm bảo giao hàng an toàn.' },
              { icon: '💳', title: 'Thanh Toán An Toàn', desc: 'Hỗ trợ nhiều phương thức thanh toán. Giao dịch an toàn 100%.' },
              { icon: '⭐', title: 'Chất Lượng Tuyển Chọn', desc: 'Mỗi cuốn sách đều được kiểm tra chất lượng trước khi giao.' }
            ].map((benefit, i) => (
              <div key={i} className="text-center space-y-3">
                <span className="text-5xl">{benefit.icon}</span>
                <h3 className="text-xl font-bold text-gray-900">{benefit.title}</h3>
                <p className="text-gray-500">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-indigo-50 rounded-3xl p-8 lg:p-16 text-center relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">Đừng Bỏ Lỡ Cập Nhật</h2>
            <p className="text-gray-600">Đăng ký nhận bản tin của chúng tôi và nhận giảm giá 10% cho đơn hàng đầu tiên.</p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                placeholder="Nhập email của bạn"
                className="flex-grow px-6 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors">
                Đăng Ký
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
