import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CartSidebar from '../components/CartSidebar';
import BottomNav from '../components/BottomNav';

export const ClientLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-brand-bg">
      <Navbar />
      
      {/* Main Content Area */}
      <main className="flex-grow pt-16">
        <Outlet />
      </main>
      
      <Footer />
      <BottomNav />
      <CartSidebar />
    </div>
  );
};

export default ClientLayout;
