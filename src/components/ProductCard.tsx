import * as React from "react"
import { Link } from 'react-router-dom';
import { Card, CardContent } from './ui/card.tsx';
import { Badge } from './ui/badge.tsx';
import { Heart } from 'lucide-react';
import { Button } from './ui/button.tsx';
import { motion } from 'motion/react';
import { useWishlist } from '../store/useWishlist.ts';
import { toast } from 'sonner';

interface ProductCardProps {
  product: {
    _id: string;
    name: string;
    slug: string;
    price: number;
    discount?: number;
    images: string[];
    category: string;
    isFeatured?: boolean;
  };
  key?: string | number;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { toggleItem, isWishlisted } = useWishlist();
  const active = isWishlisted(product._id);

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product._id);
    toast.info(active ? 'Removed from wishlist' : 'Added to wishlist');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <Link to={`/product/${product.slug}`}>
        <Card className="rounded-none border-0 shadow-none overflow-hidden bg-slate-100">
          <CardContent className="p-0 aspect-[3/4] relative">
            <img
              src={product.images[0] || 'https://via.placeholder.com/600x800?text=T-Shirt'}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {product.discount > 0 && (
              <Badge className="absolute top-4 left-4 bg-red-600 rounded-none border-0 text-[10px] font-black tracking-widest">
                SALE -{product.discount}%
              </Badge>
            )}
            {!product.discount && product.isFeatured && (
              <Badge className="absolute top-4 left-4 bg-white text-slate-900 rounded-none border-0 text-[10px] font-black tracking-widest uppercase">
                Best Seller
              </Badge>
            )}
            <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/5 transition-colors duration-300" />
            
            {/* Quick Actions overlay */}
            <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
               <Button className="w-full bg-white text-slate-900 rounded-none border-0 font-black text-[10px] tracking-[0.2em] uppercase hover:bg-slate-100 h-10">
                 Quick View
               </Button>
            </div>
          </CardContent>
        </Card>
      </Link>
      
      <div className="mt-4 flex flex-col">
        <div className="flex justify-between items-start mb-1">
          <Link to={`/product/${product.slug}`} className="block">
            <h3 className="text-sm font-black uppercase tracking-tight group-hover:text-blue-600 transition-colors">
              {product.name}
            </h3>
          </Link>
          <button 
            onClick={handleWishlist}
            className={`transition-colors ${active ? 'text-red-500' : 'text-slate-300 hover:text-red-500'}`}
          >
            <Heart className={`h-4 w-4 ${active ? 'fill-current' : ''}`} />
          </button>
        </div>
        
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-3">
          {product.category} • Premium Fit
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-black text-blue-600 tracking-tighter">
              ${(product.price * (1 - (product.discount || 0) / 100)).toFixed(2)}
            </span>
            {product.discount > 0 && (
              <span className="text-[10px] text-slate-300 line-through tracking-tighter">${product.price}</span>
            )}
          </div>
          
          <button 
            className="bg-green-500 hover:bg-green-600 text-white p-1.5 flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest transition-colors shadow-lg shadow-green-500/20"
            onClick={(e) => {
               e.preventDefault();
               const msg = encodeURIComponent(`Hi! I'm interested in the ${product.name} Shell.`);
               window.open(`https://wa.me/1234567890?text=${msg}`);
            }}
          >
             <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
               <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.996-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.224-3.62c1.54.914 3.51 1.387 5.46 1.388 5.617 0 10.186-4.568 10.188-10.186.002-5.619-4.565-10.187-10.186-10.187-2.72 0-5.277 1.059-7.199 2.981-1.921 1.921-2.978 4.477-2.98 7.198-.002 2.147.591 4.231 1.713 5.993l-1.082 3.95 4.079-1.07z"/>
             </svg>
             Order
          </button>
        </div>
      </div>
    </motion.div>
  );
}
