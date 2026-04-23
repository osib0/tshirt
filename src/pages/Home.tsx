import { useEffect, useState } from 'react';
import Layout from '../components/Layout.tsx';
import { Button } from '../components/ui/button.tsx';
import { motion } from 'motion/react';
import { ArrowRight, Star, Truck, ShieldCheck, Headphones, Package } from 'lucide-react';
import ProductCard from '../components/ProductCard.tsx';
import { apiFetch } from '../lib/api.ts';
import { Link } from 'react-router-dom';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await apiFetch('/products?limit=4');
        setFeaturedProducts(data.slice(0, 4));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[650px] border-b border-slate-100 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto h-full grid grid-cols-1 md:grid-cols-2">
          <div className="z-10 flex flex-col justify-center items-start text-left px-4 sm:px-6 lg:px-8 bg-slate-50/80 md:bg-transparent backdrop-blur-sm md:backdrop-blur-0">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-blue-600 font-bold tracking-[0.2em] text-[10px] uppercase mb-4"
            >
              New Season Arrivals
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl font-black leading-[0.85] text-slate-900 mb-8 uppercase tracking-tighter"
            >
              THE PERFECT<br/>ESSENTIALS.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-slate-500 max-w-sm mb-10 text-sm font-medium tracking-wide leading-relaxed"
            >
              Premium 240GSM cotton, oversized fit, and timeless silhouettes. Designed to last, crafted to wear every single day.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link to="/products">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white rounded-none px-10 h-14 font-black tracking-widest text-[10px] transition-all">
                  SHOP NOW
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="border-slate-300 text-slate-900 rounded-none px-10 h-14 font-black tracking-widest text-[10px] hover:bg-slate-100 transition-all">
                LOOKBOOK
              </Button>
            </motion.div>
          </div>
          
          <div className="relative overflow-hidden group h-full hidden md:block">
            <div className="absolute inset-0 bg-blue-100 flex items-center justify-center">
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-80 h-[480px] bg-white shadow-2xl flex items-center justify-center p-8 transition-transform group-hover:scale-105 duration-700"
              >
                <div className="w-full h-full border-2 border-dashed border-blue-200 flex flex-col items-center justify-center">
                  <Package className="w-20 h-20 text-blue-100 mb-4" />
                  <span className="text-[10px] text-blue-300 uppercase tracking-widest font-black">Cotton Heavyweight</span>
                </div>
              </motion.div>
            </div>
            <div className="absolute bottom-12 right-12 bg-white p-6 border border-slate-100 shadow-xl">
              <p className="text-[10px] text-slate-400 font-bold uppercase mb-1 tracking-widest">Limited Edition</p>
              <p className="text-lg font-black tracking-tight uppercase">Azure Blue Heavyweight</p>
              <p className="text-blue-600 font-black text-xl">$35.00</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 border-b border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 bg-blue-50 rounded-none flex items-center justify-center text-blue-600">
                <Truck className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm uppercase">Free Shipping</h4>
                <p className="text-xs text-gray-500">On all orders over $99</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 bg-blue-50 flex items-center justify-center text-blue-600">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm uppercase">Secure Payment</h4>
                <p className="text-xs text-gray-500">100% secure checkouts</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 bg-blue-50 flex items-center justify-center text-blue-600">
                <Headphones className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm uppercase">24/7 Support</h4>
                <p className="text-xs text-gray-500">Expert help anytime</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 bg-blue-50 flex items-center justify-center text-blue-600">
                <Star className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm uppercase">Best Quality</h4>
                <p className="text-xs text-gray-500">Premium heavy cotton</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-blue-600 font-bold tracking-widest text-[10px] uppercase block mb-2">Most Wanted</span>
              <h2 className="text-4xl font-black tracking-tighter uppercase">Featured Shells</h2>
            </div>
            <Link to="/products" className="text-sm font-bold border-b-2 border-blue-600 pb-1 hover:text-blue-600 transition-colors">
              VIEW ALL PRODUCTS
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {loading ? (
              Array(4).fill(0).map((_, i) => (
                <div key={i} className="space-y-4">
                  <div className="aspect-[3/4] bg-gray-100 animate-pulse" />
                  <div className="h-4 bg-gray-100 w-3/4 animate-pulse" />
                  <div className="h-4 bg-gray-100 w-1/2 animate-pulse" />
                </div>
              ))
            ) : (
              featuredProducts.map((p: any) => (
                <ProductCard key={p._id} product={p} />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Categories Grid (Bento Style) */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Link to="/category/Men" className="relative h-[600px] overflow-hidden group lg:col-span-1">
              <img src="https://images.unsplash.com/photo-1491336477066-31156b5e4f35?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute bottom-10 left-10 text-white">
                <h3 className="text-4xl font-black tracking-tighter mb-4">MEN</h3>
                <Button variant="outline" className="text-white border-white rounded-none hover:bg-white hover:text-black">SHOP NOW</Button>
              </div>
            </Link>
            <Link to="/category/Women" className="relative h-[600px] overflow-hidden group lg:col-span-1">
              <img src="https://images.unsplash.com/photo-1525130413817-d45c1d127c42?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute bottom-10 left-10 text-white">
                <h3 className="text-4xl font-black tracking-tighter mb-4">WOMEN</h3>
                <Button variant="outline" className="text-white border-white rounded-none hover:bg-white hover:text-black">SHOP NOW</Button>
              </div>
            </Link>
            <Link to="/category/Oversized" className="relative h-[600px] overflow-hidden group lg:col-span-1 md:col-span-2">
              <img src="https://images.unsplash.com/photo-1558191053-8edcb01e1da3?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute bottom-10 left-10 text-white">
                <h3 className="text-4xl font-black tracking-tighter mb-4">OVERSIZED</h3>
                <Button variant="outline" className="text-white border-white rounded-none hover:bg-white hover:text-black">SHOP NOW</Button>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
