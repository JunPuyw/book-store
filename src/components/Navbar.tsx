import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Page } from '../../types';
import { useShop } from '../context/ShopContext';

interface NavbarProps {
  currentPage: Page;
}

const NavItem = ({ to, page, label, currentPage, onClick }: { to: string; page: Page; label: string; currentPage: Page; onClick: () => void }) => (
  <Link
    to={to}
    onClick={onClick}
    className={`px-3 py-2 text-sm font-medium transition-colors ${currentPage === page ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-600 hover:text-indigo-600'}`}
  >
    {label}
  </Link>
);

const Navbar: React.FC<NavbarProps> = ({ currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { cartCount, wishlistCount } = useShop();

  return (
    <nav className="bg-white shadow-sm fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center space-x-2 cursor-pointer">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">B</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">BiblioTech</span>
          </Link>

          <div className="hidden md:flex space-x-8">
            <NavItem to="/" page={Page.HOME} label="Trang chủ" currentPage={currentPage} onClick={() => setIsOpen(false)} />
            <NavItem to="/books" page={Page.PRODUCT_LIST} label="Sách" currentPage={currentPage} onClick={() => setIsOpen(false)} />
            <NavItem to="/about" page={Page.ABOUT} label="Về chúng tôi" currentPage={currentPage} onClick={() => setIsOpen(false)} />
            <NavItem to="/contact" page={Page.CONTACT} label="Liên hệ" currentPage={currentPage} onClick={() => setIsOpen(false)} />
            <NavItem to="/admin" page={Page.ADMIN_DASHBOARD} label="Quản trị" currentPage={currentPage} onClick={() => setIsOpen(false)} />
          </div>

          <div className="flex items-center space-x-4">
            <Link to="/wishlist" className="relative p-2 text-gray-500 hover:text-indigo-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link to="/cart" className="relative p-2 text-gray-500 hover:text-indigo-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-indigo-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-gray-500">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" /></svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t p-4 flex flex-col space-y-2 animate-in slide-in-from-top duration-300">
          <NavItem to="/" page={Page.HOME} label="Trang chủ" currentPage={currentPage} onClick={() => setIsOpen(false)} />
          <NavItem to="/books" page={Page.PRODUCT_LIST} label="Sách" currentPage={currentPage} onClick={() => setIsOpen(false)} />
          <NavItem to="/about" page={Page.ABOUT} label="Về chúng tôi" currentPage={currentPage} onClick={() => setIsOpen(false)} />
          <NavItem to="/contact" page={Page.CONTACT} label="Liên hệ" currentPage={currentPage} onClick={() => setIsOpen(false)} />
          <NavItem to="/admin" page={Page.ADMIN_DASHBOARD} label="Quản trị" currentPage={currentPage} onClick={() => setIsOpen(false)} />
        </div>
      )}
    </nav>
  );
};

export default Navbar;
