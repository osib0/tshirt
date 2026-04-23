import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Heart, 
  Settings, 
  LogOut, 
  Package, 
  Users, 
  ArrowLeft,
  Menu,
  X
} from 'lucide-react';
import { useAuth } from '../store/useAuth.ts';
import { Button } from './ui/button.tsx';
import { apiFetch } from '../lib/api.ts';
import { toast } from 'sonner';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const handleLogout = async () => {
    try {
      await apiFetch('/auth/logout', { method: 'POST' });
      logout();
      toast.success('Logged out successfully');
      navigate('/');
    } catch (err) {
      toast.error('Logout failed');
    }
  };

  const userMenus = [
    { name: 'Overview', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'My Orders', icon: ShoppingBag, path: '/dashboard/orders' },
    { name: 'Wishlist', icon: Heart, path: '/dashboard/wishlist' },
    { name: 'Settings', icon: Settings, path: '/dashboard/settings' },
  ];

  const adminMenus = [
    { name: 'Admin Hub', icon: Package, path: '/dashboard/admin' },
    { name: 'Users', icon: Users, path: '/dashboard/admin/users' },
    { name: 'Products', icon: ShoppingBag, path: '/dashboard/admin/products' },
    { name: 'Sales', icon: LayoutDashboard, path: '/dashboard/admin/sales' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden bg-white border-b border-slate-100 p-4 flex items-center justify-between sticky top-0 z-50">
        <span className="font-black tracking-tighter text-blue-600 text-xl uppercase">T-SHELLS</span>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed inset-0 z-40 bg-white border-r border-slate-100 transform transition-transform duration-300 md:relative md:translate-x-0
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        w-72 flex flex-col h-screen
      `}>
        <div className="p-8 hidden md:block">
          <Link to="/" className="text-3xl font-black tracking-tighter text-blue-600 uppercase">T-SHELLS</Link>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-2">DASHBOARD</p>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-8 overflow-y-auto">
          <div>
            <p className="px-4 text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Personal</p>
            <ul className="space-y-1">
              {userMenus.map((menu) => (
                <li key={menu.path}>
                  <Link 
                    to={menu.path} 
                    className={`
                      flex items-center gap-4 px-4 py-3 text-[11px] font-black uppercase tracking-widest transition-all
                      ${isActive(menu.path) ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}
                    `}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <menu.icon className="h-4 w-4" />
                    {menu.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {user?.role === 'admin' && (
            <div>
              <p className="px-4 text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Administration</p>
              <ul className="space-y-1">
                {adminMenus.map((menu) => (
                  <li key={menu.path}>
                    <Link 
                      to={menu.path} 
                      className={`
                        flex items-center gap-4 px-4 py-3 text-[11px] font-black uppercase tracking-widest transition-all
                        ${isActive(menu.path) ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}
                      `}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <menu.icon className="h-4 w-4" />
                      {menu.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </nav>

        <div className="p-4 border-t border-slate-100 space-y-2">
          <Link to="/">
            <Button variant="ghost" className="w-full justify-start gap-4 h-12 text-[11px] font-black uppercase tracking-widest text-slate-500 hover:text-blue-600">
              <ArrowLeft className="h-4 w-4" />
              Main Shop
            </Button>
          </Link>
          <Button 
            onClick={handleLogout}
            variant="ghost" 
            className="w-full justify-start gap-4 h-12 text-[11px] font-black uppercase tracking-widest text-red-500 hover:bg-red-50 hover:text-red-600"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto p-6 md:p-12">
          {children}
        </div>
      </main>
    </div>
  );
}
