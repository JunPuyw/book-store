import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Page } from '../../types';

const MainLayout: React.FC = () => {
    const location = useLocation();

    const getCurrentPage = (): Page => {
        const path = location.pathname;
        if (path === '/') return Page.HOME;
        if (path === '/books') return Page.PRODUCT_LIST;
        if (path.startsWith('/books/')) return Page.PRODUCT_DETAIL;
        if (path === '/cart') return Page.CART;
        if (path === '/checkout') return Page.CHECKOUT;
        if (path === '/order-success') return Page.ORDER_SUCCESS;
        if (path === '/about') return Page.ABOUT;
        if (path === '/contact') return Page.CONTACT;
        if (path === '/wishlist') return Page.WISHLIST;
        if (path === '/admin') return Page.ADMIN_DASHBOARD;
        return Page.HOME;
    };

    return (
        <div className="flex flex-col min-h-screen">
            <Navbar currentPage={getCurrentPage()} />
            <main className="flex-grow pt-16">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default MainLayout;
