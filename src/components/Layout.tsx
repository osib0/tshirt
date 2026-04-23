import React from 'react';
import Navbar from './Navbar.tsx';
import { Toaster } from './ui/sonner.tsx';
import { MessageCircle } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/dashboard');

  if (isDashboard) {
    return (
      <div className="min-h-screen bg-white font-sans text-gray-900">
        <main>{children}</main>
        <Toaster position="top-center" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Navbar />
      <main>
        {children}
      </main>
      
      {/* Loyalty/Status Bar */}
      <footer className="h-10 bg-slate-900 flex items-center justify-between px-8 text-[10px] text-slate-400 uppercase tracking-[0.2em] font-bold">
        <div className="flex gap-8">
          <span>Member Points: 450</span>
          <span className="text-blue-500">Level: Elite</span>
        </div>
        <div className="flex gap-8 hidden sm:flex">
          <span>Free Shipping Over $75</span>
          <span>Secure Checkout via WhatsApp</span>
        </div>
      </footer>

      <footer className="bg-white border-t border-slate-100 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <h2 className="text-2xl font-black tracking-tighter text-blue-600 mb-4">T-SHELLS</h2>
              <p className="text-gray-500 max-w-sm mb-6">
                Premium T-shirts designed for comfort and style. Minimum aesthetic, high-quality fabric.
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4">SHOP</h3>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><Link to="/category/Men">Men</Link></li>
                <li><Link to="/category/Women">Women</Link></li>
                <li><Link to="/category/Oversized">Oversized</Link></li>
                <li><Link to="/category/Printed">Printed</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">SUPPORT</h3>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><Link to="/orders">Order Tracking</Link></li>
                <li><Link to="/wishlist">Wishlist</Link></li>
                <li><Link to="/">Contact Us</Link></li>
                <li><Link to="/">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-gray-50 text-center text-xs text-gray-400">
            &copy; {new Date().getFullYear()} T-SHELLS. All rights reserved.
          </div>
        </div>
      </footer>
      <Toaster position="top-center" />
      
      {/* Floating WhatsApp Support Button */}
      <div className="fixed bottom-14 right-8 flex items-center gap-4 z-[60] group cursor-pointer">
        <div className="bg-white px-4 py-2 shadow-xl border border-slate-100 text-[11px] font-bold uppercase tracking-wider hidden sm:block opacity-0 group-hover:opacity-100 transition-opacity">
            Need help? Chat with us
        </div>
        <a 
          href="https://wa.me/1234567890" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-14 h-14 bg-green-500 rounded-none flex items-center justify-center text-white shadow-2xl hover:scale-105 transition-transform"
        >
          <MessageCircle className="h-8 w-8" />
        </a>
      </div>
    </div>
  );
}
