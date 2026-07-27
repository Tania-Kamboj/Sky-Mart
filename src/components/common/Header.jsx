import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, LogOut, LogIn } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const Header = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { getCartCount, toggleSidebar } = useCart();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 bg-offwhite/90 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-sky-300 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">⚡</span>
            </div>
            <span className="text-xl font-bold text-gray-900">SkyMart</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className={`text-sm font-medium transition-colors ${isActive('/') ? 'text-sky-300' : 'text-gray-600 hover:text-gray-900'}`}>Home</Link>
            <Link to="/shop" className={`text-sm font-medium transition-colors ${isActive('/shop') ? 'text-sky-300' : 'text-gray-600 hover:text-gray-900'}`}>Shop</Link>
            <Link to="/about" className={`text-sm font-medium transition-colors ${isActive('/about') ? 'text-sky-300' : 'text-gray-600 hover:text-gray-900'}`}>About</Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-3 py-1.5 shadow-sm">
                <div className="w-6 h-6 bg-sky-300 rounded-full flex items-center justify-center text-xs font-bold text-white">
                  {user?.name?.charAt(0).toUpperCase() || 'J'}
                </div>
                <span className="text-sm font-medium text-gray-700 hidden sm:block">{user?.name || 'User'}</span>
              </div>
            ) : (
              <Link to="/login" className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors">
                <LogIn className="w-5 h-5" />
                <span className="hidden sm:block">Login</span>
              </Link>
            )}

            {/* Cart Button */}
            <button 
              onClick={toggleSidebar}
              className="relative p-2 rounded-xl bg-white border border-gray-200 hover:border-sky-300 transition-all shadow-sm"
            >
              <ShoppingCart className="w-5 h-5 text-gray-700" />
              {getCartCount() > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-sky-300 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {getCartCount()}
                </span>
              )}
            </button>

            {isAuthenticated && (
              <button 
                onClick={logout}
                className="p-2 rounded-xl bg-white border border-gray-200 hover:border-red-500/50 transition-all shadow-sm"
                title="Logout"
              >
                <LogOut className="w-5 h-5 text-gray-600" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;