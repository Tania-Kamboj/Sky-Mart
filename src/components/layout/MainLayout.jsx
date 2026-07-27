import React from 'react';
import Header from '../common/Header';
import Footer from '../common/Footer';
import CartSidebar from '../cart/CartSidebar';

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-offwhite flex flex-col">
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      <CartSidebar />
    </div>
  );
};

export default MainLayout;