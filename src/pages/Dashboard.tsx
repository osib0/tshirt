import { useEffect, useState } from 'react';
import DashboardLayout from '../components/DashboardLayout.tsx';
import { useAuth } from '../store/useAuth.ts';
import { apiFetch } from '../lib/api.ts';
import { Card } from '../components/ui/card.tsx';
import { Badge } from '../components/ui/badge.tsx';
import { Link, useLocation } from 'react-router-dom';
import { Package, Heart, Star, CreditCard, ChevronRight, BarChart3, TrendingUp, AlertCircle } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const location = useLocation();
  const [orders, setOrders] = useState([]);
  const [loyaltyPoints, setLoyaltyPoints] = useState(0);

  useEffect(() => {
    async function load() {
      try {
        const ordersData = await apiFetch('/orders/my-orders');
        setOrders(ordersData);
        setLoyaltyPoints((user as any)?.loyaltyPoints || 0);
      } catch (err) {
        console.error(err);
      }
    }
    load();
  }, [user]);

  // Sub-routes logic (simplified for this preview)
  const isOrders = location.pathname.includes('/orders');
  const isWishlist = location.pathname.includes('/wishlist');
  const isSettings = location.pathname.includes('/settings');
  const isAdminView = location.pathname.includes('/admin');

  if (isSettings) {
    return (
      <DashboardLayout>
        <div className="mb-12">
          <h2 className="text-4xl font-black tracking-tighter uppercase mb-2">Account Settings</h2>
          <p className="text-slate-400 text-[10px] font-bold tracking-widest uppercase">Manage your profile and security credentials</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="p-8 bg-white border border-slate-100">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Personal Information</p>
              <div className="space-y-4">
                 <div>
                    <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest">Name</label>
                    <p className="font-bold border-b border-slate-50 py-2">{user?.name}</p>
                 </div>
                 <div>
                    <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest">Email</label>
                    <p className="font-bold border-b border-slate-50 py-2">{user?.email}</p>
                 </div>
              </div>
           </div>
           <div className="p-8 bg-white border border-slate-100">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Security</p>
              <div className="space-y-4">
                 <p className="text-xs text-slate-500 mb-4">Regular password updates are recommended to keep your account secure.</p>
                 <button className="w-full h-12 bg-slate-900 text-white font-black text-[10px] uppercase tracking-widest hover:bg-black transition-all">Update Credentials</button>
              </div>
           </div>
        </div>
      </DashboardLayout>
    );
  }

  if (isWishlist) {
    return (
       <DashboardLayout>
          <div className="mb-12">
            <h2 className="text-4xl font-black tracking-tighter uppercase mb-2">My Wishlist</h2>
            <p className="text-slate-400 text-[10px] font-bold tracking-widest uppercase">Items you are tracking for later acquisition</p>
          </div>
          <div className="h-64 border border-dashed border-slate-200 flex items-center justify-center bg-white">
             <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Your wishlist is currently empty</p>
          </div>
       </DashboardLayout>
    );
  }

  if (isOrders) {
    return (
      <DashboardLayout>
        <div className="mb-12">
          <h2 className="text-4xl font-black tracking-tighter uppercase mb-2">My Orders</h2>
          <p className="text-slate-400 text-[10px] font-bold tracking-widest uppercase">History of your Shell acquisitions</p>
        </div>
        <div className="space-y-4">
          {orders.map((order: any) => (
            <div key={order._id} className="bg-white border border-slate-100 p-8 flex flex-col sm:flex-row justify-between items-center group hover:border-blue-600 transition-all">
              <div>
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-xs font-black uppercase">REF: {order._id.substring(0, 8)}</span>
                  <Badge className="rounded-none bg-blue-600 text-[10px] font-black tracking-widest">{order.status.toUpperCase()}</Badge>
                </div>
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">{new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-black mb-1">${order.totalAmount.toFixed(2)}</p>
                <p className="text-[10px] text-blue-600 font-bold uppercase tracking-widest">Tracking Details Available</p>
              </div>
            </div>
          ))}
        </div>
      </DashboardLayout>
    );
  }

  if (isAdminView && user?.role === 'admin') {
    return (
      <DashboardLayout>
        <div className="mb-12">
          <h2 className="text-4xl font-black tracking-tighter uppercase mb-2">Admin Hub</h2>
          <p className="text-slate-400 text-[10px] font-bold tracking-widest uppercase">Global Control & Intelligence</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="p-8 border-slate-100 shadow-none bg-slate-900 text-white rounded-none">
            <TrendingUp className="h-6 w-6 mb-4 text-green-400" />
            <h4 className="text-3xl font-black tracking-tighter mb-1">$4,820.00</h4>
            <p className="text-[10px] uppercase font-black tracking-widest text-slate-400">Total Revenue</p>
          </Card>
          <Card className="p-8 border-slate-100 shadow-none bg-white rounded-none">
            <Package className="h-6 w-6 mb-4 text-blue-600" />
            <h4 className="text-3xl font-black tracking-tighter mb-1">124</h4>
            <p className="text-[10px] uppercase font-black tracking-widest text-slate-400">Active Shipments</p>
          </Card>
          <Card className="p-8 border-slate-100 shadow-none bg-white rounded-none">
            <BarChart3 className="h-6 w-6 mb-4 text-orange-500" />
            <h4 className="text-3xl font-black tracking-tighter mb-1">2,410</h4>
            <p className="text-[10px] uppercase font-black tracking-widest text-slate-400">Unique Visits</p>
          </Card>
          <Card className="p-8 border-slate-100 shadow-none bg-white rounded-none">
            <AlertCircle className="h-6 w-6 mb-4 text-red-500" />
            <h4 className="text-3xl font-black tracking-tighter mb-1">12</h4>
            <p className="text-[10px] uppercase font-black tracking-widest text-slate-400">Support Tickets</p>
          </Card>
        </div>

        <div className="bg-white border border-slate-100 p-8">
          <h3 className="text-xl font-black uppercase tracking-widest mb-8 border-b border-slate-100 pb-4">Live Product Inventory</h3>
          <div className="flex items-center justify-center h-48 bg-slate-50 border border-dashed border-slate-200">
             <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Inventory Management Module Loaded</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mb-12">
        <h2 className="text-5xl font-black tracking-tighter uppercase mb-2">Welcome Back, {user?.name.split(' ')[0]}</h2>
        <p className="text-slate-400 text-[10px] font-bold tracking-widest uppercase">Member Since June 2024</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-16">
        <Card className="rounded-none border-0 bg-blue-600 text-white p-8 shadow-2xl shadow-blue-600/20">
          <div className="flex justify-between items-start mb-6">
            <Star className="h-8 w-8" />
            <Badge variant="outline" className="text-white border-white rounded-none font-black text-[10px] tracking-widest uppercase">ELITE MEMBER</Badge>
          </div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mb-1">Loyalty Points</p>
          <h3 className="text-4xl font-black">{loyaltyPoints}</h3>
          <p className="text-[10px] mt-6 opacity-80 uppercase tracking-widest font-black">150 points to GOLD tier</p>
        </Card>
        
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <Card className="rounded-none border-slate-100 shadow-none p-8 flex flex-col justify-center items-center text-center bg-white border border-slate-100">
            <Package className="h-6 w-6 mb-4 text-blue-600" />
            <h4 className="text-3xl font-black">{orders.length}</h4>
            <p className="text-[10px] text-slate-400 uppercase tracking-[0.2em] font-black">Total Orders</p>
          </Card>
          <Card className="rounded-none border-slate-100 shadow-none p-8 flex flex-col justify-center items-center text-center bg-white border border-slate-100">
            <Heart className="h-6 w-6 mb-4 text-red-500" />
            <h4 className="text-3xl font-black">0</h4>
            <p className="text-[10px] text-slate-400 uppercase tracking-[0.2em] font-black">Wishlist Items</p>
          </Card>
          <Card className="rounded-none border-slate-100 shadow-none p-8 flex flex-col justify-center items-center text-center bg-white border border-slate-100">
            <CreditCard className="h-6 w-6 mb-4 text-green-500" />
            <h4 className="text-3xl font-black">${(loyaltyPoints * 0.1).toFixed(2)}</h4>
            <p className="text-[10px] text-slate-400 uppercase tracking-[0.2em] font-black">Store Credits</p>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <h3 className="text-2xl font-black tracking-tighter uppercase mb-8 border-b border-slate-100 pb-4">Activity Log</h3>
          {orders.length > 0 ? (
            <div className="space-y-4">
              {orders.slice(0, 3).map((order: any) => (
                <div key={order._id} className="border border-slate-100 p-6 flex items-center justify-between bg-white group hover:bg-slate-50 transition-all">
                  <div className="flex items-center gap-6">
                     <div className="w-12 h-12 bg-slate-100 flex items-center justify-center font-black text-xs">SHP</div>
                     <div>
                        <p className="text-xs font-black uppercase">Order Received</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{new Date(order.createdAt).toLocaleDateString()}</p>
                     </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-300 group-hover:translate-x-1 transition-all" />
                </div>
              ))}
            </div>
          ) : (
             <div className="h-48 border border-dashed border-slate-200 flex items-center justify-center">
                <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">No activities found</p>
             </div>
          )}
        </div>

        <div className="space-y-8">
          <h3 className="text-2xl font-black tracking-tighter uppercase mb-8 border-b border-slate-100 pb-4">Tier Progress</h3>
          <div className="bg-white border border-slate-100 p-8">
             <div className="h-2 w-full bg-slate-100 mb-4 overflow-hidden">
                <div className="h-full bg-blue-600 w-2/3" />
             </div>
             <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">You are 68% of the way to Gold Status.</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
