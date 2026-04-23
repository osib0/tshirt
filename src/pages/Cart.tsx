import { Link, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout.tsx';
import { useCart } from '../store/useCart.ts';
import { Button } from '../components/ui/button.tsx';
import { Trash2, Minus, Plus, ShoppingBag, ArrowLeft, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';
import { apiFetch } from '../lib/api.ts';
import { useAuth } from '../store/useAuth.ts';

export default function Cart() {
  const { items, removeItem, updateQuantity, getTotal, clearCart } = useCart();
  const { user, token } = useAuth();
  const navigate = useNavigate();

  const total = getTotal();

  const handleCheckout = async () => {
    if (!user) {
      toast.error('Please login to continue');
      navigate('/auth');
      return;
    }

    try {
      // Save order to DB first
      const order = await apiFetch('/orders', {
        method: 'POST',
        body: JSON.stringify({
          products: items.map(i => ({ 
            productId: i.id, 
            quantity: i.quantity, 
            size: i.size, 
            price: i.price 
          })),
          totalAmount: total
        }),
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      // Prepare WhatsApp message
      const itemsText = items.map(i => `- ${i.name} (${i.size}) x${i.quantity} = $${(i.price * i.quantity).toFixed(2)}`).join('\n');
      const message = `ORDER #${order._id}
Hello T-SHELLS! I'd like to confirm my order:

${itemsText}

💰 TOTAL AMOUNT: $${total.toFixed(2)}
👤 CUSTOMER: ${user.name}

Please confirm my order. Thanks!`;

      const whatsappUrl = `https://wa.me/1234567890?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
      
      clearCart();
      toast.success('Order initiated on WhatsApp!');
      navigate('/');
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  if (items.length === 0) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-32 text-center">
          <div className="flex justify-center mb-8">
            <ShoppingBag className="h-24 w-24 text-gray-100" />
          </div>
          <h1 className="text-4xl font-black tracking-tighter uppercase mb-4">YOUR BAG IS EMPTY</h1>
          <p className="text-gray-500 mb-8 max-w-md mx-auto uppercase tracking-widest text-sm">
            Looks like you haven't added any shells to your bag yet.
          </p>
          <Link to="/products">
            <Button className="bg-blue-600 rounded-none h-14 px-10 font-bold tracking-widest">
              START SHOPPING
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
        <h1 className="text-5xl font-black tracking-tighter uppercase mb-12">SHOPPING BAG</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
          <div className="lg:col-span-2 space-y-8">
            {items.map((item) => (
              <div key={`${item.id}-${item.size}`} className="flex gap-6 pb-8 border-b border-gray-100 items-center">
                <div className="h-40 w-30 bg-gray-50 flex-shrink-0 overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col sm:flex-row justify-between">
                  <div className="space-y-1">
                    <h3 className="font-bold uppercase tracking-tight text-lg">{item.name}</h3>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">SIZE: {item.size}</p>
                    <p className="text-sm font-black text-blue-600 mt-2">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center space-x-6 mt-4 sm:mt-0">
                    <div className="flex items-center space-x-3 border border-gray-100 p-1">
                      <Button variant="ghost" size="icon" onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)} className="h-8 w-8 rounded-none">
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                      <Button variant="ghost" size="icon" onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)} className="h-8 w-8 rounded-none">
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => removeItem(item.id, item.size)} className="text-gray-300 hover:text-red-500">
                      <Trash2 className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            <Link to="/products" className="inline-flex items-center text-sm font-bold text-gray-400 hover:text-blue-600 transition-colors">
              <ArrowLeft className="mr-2 h-4 w-4" /> CONTINUE SHOPPING
            </Link>
          </div>

          <div className="bg-gray-50 p-8 space-y-8 sticky top-24">
            <h2 className="text-xl font-black uppercase tracking-tighter">Summary</h2>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 font-medium uppercase tracking-widest">Subtotal</span>
                <span className="font-bold text-gray-900">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 font-medium uppercase tracking-widest">Shipping</span>
                <span className="font-bold text-gray-900">{total > 99 ? 'FREE' : '$10.00'}</span>
              </div>
              <div className="pt-4 border-t border-gray-200 flex justify-between">
                <span className="text-lg font-black uppercase tracking-tighter">Total</span>
                <span className="text-2xl font-black text-blue-600">${(total > 99 ? total : total + 10).toFixed(2)}</span>
              </div>
            </div>
            <Button 
                onClick={handleCheckout}
                className="w-full h-16 bg-green-600 hover:bg-green-700 text-white rounded-none font-bold tracking-widest group"
            >
              ORDER VIA WHATSAPP <MessageCircle className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <p className="text-[10px] text-gray-400 text-center uppercase tracking-widest leading-relaxed">
              * By clicking above, you will be redirected to WhatsApp to confirm your order details and delivery address.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
