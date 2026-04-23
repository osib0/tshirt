import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout.tsx';
import { apiFetch } from '../lib/api.ts';
import { Button } from '../components/ui/button.tsx';
import { Badge } from '../components/ui/badge.tsx';
import { useCart } from '../store/useCart.ts';
import { motion } from 'motion/react';
import { Heart, MessageCircle, Minus, Plus, ShoppingBag, Star, Share2, Truck, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      try {
        const data = await apiFetch(`/products/by-slug/${slug}`);
        setProduct(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [slug]);

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('Please select a size');
      return;
    }
    addItem({
      id: product._id,
      name: product.name,
      price: product.price * (1 - (product.discount || 0) / 100),
      image: product.images[0],
      size: selectedSize,
      quantity: quantity
    });
    toast.success('Added to cart');
  };

  const handleWhatsAppOrder = () => {
    if (!selectedSize) {
      toast.error('Please select a size');
      return;
    }
    const message = `Hello T-SHELLS! I'd like to order:
🛍️ *${product.name}*
📏 Size: ${selectedSize}
🔢 Quantity: ${quantity}
💰 Total: $${(product.price * (1 - (product.discount || 0) / 100) * quantity).toFixed(2)}
🖼️ Image: ${product.images[0]}`;
    
    const whatsappUrl = `https://wa.me/1234567890?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    toast.info('Opening WhatsApp...');
  };

  if (loading) return <Layout><div className="h-screen flex items-center justify-center">LOADING...</div></Layout>;
  if (!product) return <Layout><div className="h-screen flex items-center justify-center">PRODUCT NOT FOUND</div></Layout>;

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {/* Images Section */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="aspect-[3/4] overflow-hidden bg-gray-100"
            >
              <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
            </motion.div>
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img: string, i: number) => (
                <div key={i} className="aspect-square bg-gray-100 overflow-hidden cursor-pointer opacity-50 hover:opacity-100 transition-opacity">
                  <img src={img} alt={`${product.name} ${i}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Details Section */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center justify-between mb-4">
                <Badge className="bg-blue-600 rounded-none border-0 uppercase tracking-widest text-[10px]">{product.category}</Badge>
                <div className="flex items-center space-x-1 text-yellow-400">
                  <Star className="h-4 w-4 fill-current" />
                  <span className="text-sm font-bold text-gray-900">{product.rating || '4.8'}</span>
                </div>
              </div>
              <h1 className="text-5xl font-black tracking-tighter uppercase mb-4">{product.name}</h1>
              <div className="flex items-center space-x-4">
                <span className="text-3xl font-black text-blue-600">
                  ${(product.price * (1 - (product.discount || 0) / 100)).toFixed(2)}
                </span>
                {product.discount > 0 && (
                  <span className="text-xl text-gray-400 line-through">${product.price}</span>
                )}
              </div>
            </div>

            <p className="text-gray-500 leading-relaxed text-sm">
              {product.description}
            </p>

            <div className="space-y-4">
              <h3 className="text-xs font-black uppercase tracking-widest">Select Size</h3>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size: string) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-12 w-12 flex items-center justify-center border-2 transition-all font-bold ${
                      selectedSize === size 
                        ? 'border-blue-600 bg-blue-600 text-white' 
                        : 'border-gray-200 hover:border-black text-gray-400 hover:text-black'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-black uppercase tracking-widest">Quantity</h3>
              <div className="flex items-center space-x-4 w-32 border-2 border-gray-100 p-1">
                <Button variant="ghost" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="rounded-none">
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="flex-1 text-center font-bold">{quantity}</span>
                <Button variant="ghost" size="icon" onClick={() => setQuantity(quantity + 1)} className="rounded-none">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Button 
                onClick={handleAddToCart}
                className="h-16 bg-black hover:bg-gray-800 text-white rounded-none font-bold text-sm tracking-widest group"
              >
                ADD TO BAG <ShoppingBag className="ml-2 h-5 w-5 transition-transform group-hover:scale-110" />
              </Button>
              <Button 
                onClick={handleWhatsAppOrder}
                className="h-16 bg-green-600 hover:bg-green-700 text-white rounded-none font-bold text-sm tracking-widest group"
              >
                ORDER ON WHATSAPP <MessageCircle className="ml-2 h-5 w-5 transition-transform group-hover:scale-110" />
              </Button>
            </div>

            <div className="flex items-center space-x-6 pt-6 border-t border-gray-100">
              <button className="flex items-center space-x-2 text-sm font-bold hover:text-red-500 transition-colors">
                <Heart className="h-5 w-5" />
                <span>WISHLIST</span>
              </button>
              <button className="flex items-center space-x-2 text-sm font-bold hover:text-blue-600 transition-colors">
                <Share2 className="h-5 w-5" />
                <span>SHARE</span>
              </button>
            </div>
            
            <div className="bg-gray-50 p-6 space-y-4">
              <div className="flex items-center space-x-3">
                <Truck className="h-5 w-5 text-gray-400" />
                <span className="text-xs text-gray-600 font-medium">FREE SHIPPING ON ORDERS OVER $99</span>
              </div>
              <div className="flex items-center space-x-3">
                <ShieldCheck className="h-5 w-5 text-gray-400" />
                <span className="text-xs text-gray-600 font-medium">AUTHENTIC PRODUCT GUARANTEE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
