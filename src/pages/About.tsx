
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 space-y-20">
      {/* Intro */}
      <section className="flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 space-y-6">
          <h1 className="text-5xl font-black text-gray-900">Về BiblioTech</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            BiblioTech là hệ thống nhà sách kỹ thuật số hiện đại được thiết kế cho người đọc ngày nay. Sứ mệnh của chúng tôi là dân chủ hóa việc tiếp cận tri thức thông qua trải nghiệm mua sắm liền mạch, ưu tiên công nghệ.
          </p>
          <div className="grid grid-cols-2 gap-6 pt-4">
            <div className="p-4 bg-indigo-50 rounded-2xl">
              <p className="text-3xl font-black text-indigo-600">5k+</p>
              <p className="text-sm font-bold text-gray-500 uppercase">Sách Có Sẵn</p>
            </div>
            <div className="p-4 bg-indigo-50 rounded-2xl">
              <p className="text-3xl font-black text-indigo-600">10k+</p>
              <p className="text-sm font-bold text-gray-500 uppercase">Độc Giả Hài Lòng</p>
            </div>
          </div>
        </div>
        <div className="flex-1">
          <img src="https://picsum.photos/seed/about-book/800/600" className="rounded-3xl shadow-2xl" alt="Storefront" />
        </div>
      </section>

      {/* Project Specs (For Report) */}
      <section className="bg-gray-900 text-white p-12 rounded-3xl space-y-12">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Điểm Nổi Bật Của Dự Án Thực Tập</h2>
          <p className="text-gray-400">Chi tiết kỹ thuật cho bài thuyết trình và bảo vệ.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: 'Framework', content: 'React 18 + TypeScript' },
            { title: 'Styling', content: 'Tailwind CSS (Utility-first)' },
            { title: 'State Management', content: 'React Hooks & Context' },
            { title: 'Responsiveness', content: 'Thiết kế Mobile-First' }
          ].map((spec, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl">
              <h4 className="text-indigo-400 font-bold mb-2 uppercase tracking-widest text-xs">{spec.title}</h4>
              <p className="text-lg font-medium">{spec.content}</p>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-center">Các Chức Năng Cốt Lõi Đã Triển Khai</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-300">
            <li className="flex items-center gap-2"><span className="text-green-500">✔</span> Danh mục sản phẩm động với logic đa bộ lọc</li>
            <li className="flex items-center gap-2"><span className="text-green-500">✔</span> Giỏ hàng tương tác với lưu trữ cục bộ bền vững</li>
            <li className="flex items-center gap-2"><span className="text-green-500">✔</span> Phản hồi UI thời gian thực (Loaders, Trạng thái trống)</li>
            <li className="flex items-center gap-2"><span className="text-green-500">✔</span> Quy trình thanh toán đa bước với xác thực biểu mẫu</li>
            <li className="flex items-center gap-2"><span className="text-green-500">✔</span> Bảng điều khiển quản trị giả lập để theo dõi đơn hàng/kho</li>
            <li className="flex items-center gap-2"><span className="text-green-500">✔</span> Bố cục thích ứng cho Desktop, Tablet và Mobile</li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default About;
