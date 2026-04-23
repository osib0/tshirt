import { ShoppingCart, User, Heart, Search, Menu, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../store/useCart.ts';
import { useAuth } from '../store/useAuth.ts';
import { Button } from './ui/button.tsx';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const { items } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const cartCount = items.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="text-xl font-black tracking-tighter text-blue-600 uppercase">
            Tee.Co
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/products" className="text-xs font-bold tracking-widest hover:text-blue-600 transition-colors uppercase">Shop</Link>
            <Link to="/category/Men" className="text-xs font-bold tracking-widest hover:text-blue-600 transition-colors uppercase">Men</Link>
            <Link to="/category/Women" className="text-xs font-bold tracking-widest hover:text-blue-600 transition-colors uppercase">Women</Link>
            <Link to="/category/Oversized" className="text-xs font-bold tracking-widest hover:text-blue-600 transition-colors uppercase">Oversized</Link>
          </div>

          <div className="flex items-center space-x-6">
            <div className="hidden lg:flex items-center bg-slate-100 px-3 py-1.5 rounded-none group focus-within:ring-1 focus-within:ring-blue-600 transition-all">
              <Search className="h-4 w-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-transparent border-none text-[10px] ml-2 w-32 focus:outline-none placeholder-slate-400 font-bold uppercase tracking-widest"
              />
            </div>
            
            <div className="flex items-center space-x-2 sm:space-x-4">
              <Link to="/wishlist" className="relative group">
                <Heart className="h-5 w-5 text-slate-900 group-hover:text-blue-600 transition-colors" />
              </Link>
              <Link to="/cart" className="relative group">
                <ShoppingCart className="h-5 w-5 text-slate-900 group-hover:text-blue-600 transition-colors" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-none font-bold">
                    {cartCount}
                  </span>
                )}
              </Link>
              <div className="hidden md:block">
                {user ? (
                  <div className="flex items-center space-x-4">
                    <Link to="/dashboard" className="text-xs font-bold tracking-widest text-slate-900 hover:text-blue-600 uppercase transition-colors">{user.name}</Link>
                    <Button variant="outline" size="sm" onClick={logout} className="rounded-none border-slate-200 text-[10px] font-black tracking-widest h-8 px-4">LOGOUT</Button>
                  </div>
                ) : (
                  <Link to="/auth">
                    <User className="h-5 w-5 text-slate-900" />
                  </Link>
                )}
              </div>
              <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X /> : <Menu />}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              <Link to="/products" className="block text-lg font-bold" onClick={() => setIsMenuOpen(false)}>SHOP</Link>
              <Link to="/category/Men" className="block text-lg font-bold" onClick={() => setIsMenuOpen(false)}>MEN</Link>
              <Link to="/category/Women" className="block text-lg font-bold" onClick={() => setIsMenuOpen(false)}>WOMEN</Link>
              <Link to="/category/Oversized" className="block text-lg font-bold" onClick={() => setIsMenuOpen(false)}>OVERSIZED</Link>
              {!user && (
                <Link to="/auth" onClick={() => setIsMenuOpen(false)}>
                  <Button className="w-full bg-blue-600 rounded-none">LOGIN</Button>
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
