
import React from 'react';
import { Page } from '../../types';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        <div className="space-y-6">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">B</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">BiblioTech</span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed">
            Elevating the bookstore experience through technology and curation. Join our community of avid readers today.
          </p>
          <div className="flex space-x-4">
            {['fb', 'tw', 'ig', 'li'].map(social => (
              <div key={social} className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 hover:bg-indigo-600 hover:text-white cursor-pointer transition-all">
                <span className="text-[10px] font-bold uppercase">{social}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-bold text-gray-900 mb-6 uppercase tracking-widest text-xs">Quick Links</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li><button onClick={() => onNavigate(Page.HOME)} className="hover:text-indigo-600 transition-colors">Home</button></li>
            <li><button onClick={() => onNavigate(Page.PRODUCT_LIST)} className="hover:text-indigo-600 transition-colors">Browse Books</button></li>
            <li><button onClick={() => onNavigate(Page.ABOUT)} className="hover:text-indigo-600 transition-colors">About Us</button></li>
            <li><button onClick={() => onNavigate(Page.CONTACT)} className="hover:text-indigo-600 transition-colors">Contact</button></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-gray-900 mb-6 uppercase tracking-widest text-xs">Customer Service</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li><button className="hover:text-indigo-600 transition-colors">Shipping Policy</button></li>
            <li><button className="hover:text-indigo-600 transition-colors">Returns & Refunds</button></li>
            <li><button className="hover:text-indigo-600 transition-colors">Terms of Service</button></li>
            <li><button className="hover:text-indigo-600 transition-colors">Privacy Policy</button></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-gray-900 mb-6 uppercase tracking-widest text-xs">Contact Info</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li className="flex gap-2">
              <span className="text-indigo-600">📍</span>
              <span>123 High-Tech Park, D9, HCMC</span>
            </li>
            <li className="flex gap-2">
              <span className="text-indigo-600">📞</span>
              <span>+84 123 456 789</span>
            </li>
            <li className="flex gap-2">
              <span className="text-indigo-600">📧</span>
              <span>hello@bibliotech.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400 font-medium">
        <p>© 2023 BiblioTech Bookstore System. All rights reserved.</p>
        <p>Built with ❤️ for Internship Final Project</p>
      </div>
    </footer>
  );
};

export default Footer;
