
import React, { useState, useEffect } from 'react';
import { Page, type Book, type CartItem } from '../types';
import { BOOKS } from '../mockData';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import About from './pages/About';
import Contact from './pages/Contact';
import AdminDashboard from './pages/AdminDashboard';
import Wishlist from './pages/Wishlist';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlist, setWishlist] = useState<Book[]>(() => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = (book: Book) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === book.id);
      if (existing) {
        return prev.map(item => item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...book, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const toggleWishlist = (book: Book) => {
    setWishlist(prev => {
      const exists = prev.some(b => b.id === book.id);
      if (exists) return prev.filter(b => b.id !== book.id);
      return [...prev, book];
    });
  };

  const navigateTo = (page: Page, id?: string) => {
    setCurrentPage(page);
    if (id) setSelectedBookId(id);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case Page.HOME:
        return <Home onNavigate={navigateTo} onAddToCart={addToCart} />;
      case Page.PRODUCT_LIST:
        return <ProductList onNavigate={navigateTo} onAddToCart={addToCart} />;
      case Page.PRODUCT_DETAIL:
        const book = BOOKS.find(b => b.id === selectedBookId) || BOOKS[0];
        return <ProductDetail book={book} onAddToCart={addToCart} toggleWishlist={toggleWishlist} isInWishlist={wishlist.some(b => b.id === book.id)} />;
      case Page.CART:
        return <Cart cart={cart} updateQuantity={updateQuantity} removeFromCart={removeFromCart} onNavigate={navigateTo} />;
      case Page.CHECKOUT:
        return <Checkout cart={cart} onComplete={() => {
          setCart([]);
          navigateTo(Page.ORDER_SUCCESS);
        }} />;
      case Page.ORDER_SUCCESS:
        return <OrderSuccess onNavigate={navigateTo} />;
      case Page.ABOUT:
        return <About />;
      case Page.CONTACT:
        return <Contact />;
      case Page.WISHLIST:
        return <Wishlist wishlist={wishlist} onNavigate={navigateTo} toggleWishlist={toggleWishlist} onAddToCart={addToCart} />;
      case Page.ADMIN_DASHBOARD:
        return <AdminDashboard />;
      default:
        return <Home onNavigate={navigateTo} onAddToCart={addToCart} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar
        onNavigate={navigateTo}
        cartCount={cart.reduce((sum, i) => sum + i.quantity, 0)}
        wishlistCount={wishlist.length}
        currentPage={currentPage}
      />
      <main className="flex-grow pt-16">
        {renderPage()}
      </main>
      <Footer onNavigate={navigateTo} />
    </div>
  );
};

export default App;
