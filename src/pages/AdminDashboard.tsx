
import React from 'react';
import { MOCK_ORDERS, BOOKS } from '../../mockData';

const AdminDashboard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <div className="flex gap-2">
           <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-bold text-sm">Add New Product</button>
           <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg font-bold text-sm">Export Data</button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Revenue', value: '12,540,000đ', color: 'bg-green-500', icon: '💰' },
          { label: 'Total Orders', value: '142', color: 'bg-blue-500', icon: '📦' },
          { label: 'Books in Stock', value: '1,204', color: 'bg-purple-500', icon: '📚' },
          { label: 'Active Users', value: '842', color: 'bg-orange-500', icon: '👥' }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className={`w-12 h-12 ${stat.color} text-white rounded-xl flex items-center justify-center text-2xl shadow-lg shadow-indigo-100`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
              <p className="text-xl font-black text-gray-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Orders Table */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-50 flex justify-between items-center">
              <h3 className="font-bold text-gray-900">Recent Orders</h3>
              <button className="text-indigo-600 text-sm font-bold hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-bold">
                  <tr>
                    <th className="px-6 py-4">Order ID</th>
                    <th className="px-6 py-4">Customer</th>
                    <th className="px-6 py-4">Total</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {MOCK_ORDERS.map(order => (
                    <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-bold text-indigo-600">{order.id}</td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-bold text-gray-900">{order.customerName}</p>
                        <p className="text-xs text-gray-500">{order.email}</p>
                      </td>
                      <td className="px-6 py-4 text-sm font-bold text-gray-900">{order.totalAmount.toLocaleString()}đ</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                          order.status === 'Pending' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Low Stock Notification */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
            <h3 className="font-bold text-gray-900">Inventory Alerts</h3>
            <div className="space-y-3">
              {BOOKS.slice(0, 3).map(book => (
                <div key={book.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 transition-colors group">
                  <img src={book.image} className="w-10 h-14 object-cover rounded shadow-sm" />
                  <div className="flex-grow min-w-0">
                    <p className="text-sm font-bold text-gray-900 truncate">{book.title}</p>
                    <p className="text-xs text-red-500 font-bold">Only 2 left!</p>
                  </div>
                  <button className="text-indigo-600 font-bold text-xs opacity-0 group-hover:opacity-100 transition-opacity">Restock</button>
                </div>
              ))}
            </div>
            <button className="w-full py-3 text-sm font-bold text-gray-500 hover:text-indigo-600 bg-gray-50 rounded-xl">Check Full Inventory</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
