
import React from 'react';
import { Page } from '../../types';

interface OrderSuccessProps {
  onNavigate: (page: Page) => void;
}

const OrderSuccess: React.FC<OrderSuccessProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col items-center text-center">
      <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-8 animate-bounce">
        <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
      </div>
      <h1 className="text-4xl font-black text-gray-900 mb-4">Order Placed Successfully!</h1>
      <p className="text-lg text-gray-500 mb-12 max-w-2xl">
        Thank you for your purchase! Your order <span className="text-indigo-600 font-bold">#ORD-{Math.floor(Math.random() * 9000) + 1000}</span> has been received and is currently being processed.
      </p>
      
      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm w-full max-w-lg mb-12 text-left space-y-4">
        <h3 className="font-bold text-gray-900 border-b pb-4">What's Next?</h3>
        <div className="flex gap-4">
          <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex-shrink-0 flex items-center justify-center font-bold">1</div>
          <p className="text-gray-600">You will receive an order confirmation email shortly with all the details.</p>
        </div>
        <div className="flex gap-4">
          <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex-shrink-0 flex items-center justify-center font-bold">2</div>
          <p className="text-gray-600">Our staff will verify your order and prepare the books for shipment.</p>
        </div>
        <div className="flex gap-4">
          <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex-shrink-0 flex items-center justify-center font-bold">3</div>
          <p className="text-gray-600">Once shipped, you will receive a tracking number via SMS.</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <button 
          onClick={() => onNavigate(Page.PRODUCT_LIST)}
          className="bg-indigo-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg"
        >
          Back to Books
        </button>
        <button 
          onClick={() => onNavigate(Page.HOME)}
          className="bg-white border border-gray-200 text-gray-600 px-10 py-4 rounded-xl font-bold hover:bg-gray-50 transition-all"
        >
          Home Page
        </button>
      </div>
    </div>
  );
};

export default OrderSuccess;
