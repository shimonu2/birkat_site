import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import CartDrawer from './CartDrawer';

const Layout = () => {
    return (
        <div className="app-layout flex flex-col" style={{ minHeight: '100vh', position: 'relative' }}>
            <Header />
            <main className="flex-grow">
                <Outlet />
            </main>
            <Footer />
            <CartDrawer />
        </div>
    );
};

export default Layout;
