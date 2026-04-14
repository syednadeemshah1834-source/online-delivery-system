import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, Menu, Search, LogOut, LayoutDashboard, ChevronDown } from 'lucide-react';
import { Button } from './ui/Button';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const navigate = useNavigate();

  const getDashboardLink = () => {
    if (!user) return '/';
    return `/${user.role}/dashboard`;
  };

  const getProfileLink = () => {
    if (!user) return '/login';
    return `/${user.role}/profile`;
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="h-8 w-8 bg-orange-600 rounded-lg flex items-center justify-center">
                <ShoppingBag className="text-white" size={20} />
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900">FoodDash</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search for food..."
                className="pl-10 pr-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 w-64 transition-all"
              />
            </div>
            
            {user ? (
              <div className="flex items-center gap-4">
                <Link 
                  to={getDashboardLink()} 
                  className="text-sm font-bold text-gray-600 hover:text-orange-600 flex items-center gap-1"
                >
                  <LayoutDashboard size={18} />
                  Dashboard
                </Link>
                
                {user.role === 'customer' && (
                  <Link to="/customer/checkout" className="relative p-2 text-gray-600 hover:text-orange-600 transition-colors">
                    <ShoppingBag size={24} />
                    {items.length > 0 && (
                      <span className="absolute top-0 right-0 h-5 w-5 bg-orange-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                        {items.reduce((acc, item) => acc + item.quantity, 0)}
                      </span>
                    )}
                  </Link>
                )}

                {user.role === 'admin' && (
                  <div className="relative group">
                    <button className="flex items-center gap-1 text-sm font-bold text-orange-600 px-3 py-1 bg-orange-50 rounded-lg hover:bg-orange-100 transition-all">
                      View As <ChevronDown size={14} />
                    </button>
                    <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                      <Link to="/admin/dashboard" className="block px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 font-bold">Admin View</Link>
                      <Link to="/customer/dashboard" className="block px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 font-bold">Customer View</Link>
                      <Link to="/restaurant/dashboard" className="block px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 font-bold">Restaurant View</Link>
                    </div>
                  </div>
                )}

                <Link 
                  to={getProfileLink()} 
                  className="flex items-center gap-2 p-1 pr-3 bg-gray-50 rounded-full hover:bg-gray-100 transition-all border border-gray-100"
                >
                  <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold">
                    {user.displayName?.[0] || user.email[0].toUpperCase()}
                  </div>
                  <span className="text-sm font-bold text-gray-700">{user.displayName || 'Profile'}</span>
                </Link>
                
                <Button variant="ghost" size="icon" onClick={() => logout()}>
                  <LogOut size={20} />
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>Login</Button>
                <Button size="sm" onClick={() => navigate('/signup')}>Sign Up</Button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            {user?.role === 'customer' && (
              <Link to="/customer/checkout" className="relative p-2 text-gray-600">
                <ShoppingBag size={24} />
                {items.length > 0 && (
                  <span className="absolute top-0 right-0 h-4 w-4 bg-orange-600 text-white text-[8px] font-bold rounded-full flex items-center justify-center">
                    {items.length}
                  </span>
                )}
              </Link>
            )}
            <button className="p-2 text-gray-600">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
