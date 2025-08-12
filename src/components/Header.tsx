import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Search, ShoppingCart, User, LogOut, BarChart3, Package,
  Menu, X, QrCode, ShoppingBag, Heart
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const { wishlistItems } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsMobileMenuOpen(false);
    }
  };

  const handleLogout = () => {
    if (logout) logout();
    navigate('/');
    setIsMobileMenuOpen(false);
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-lg z-50 border-b border-gray-200">
      <div className="max-w-full px-3 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Title */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <ShoppingBag className="w-6 h-6 text-white" />
            </div>
            <span className="text-lg font-bold text-gray-800 tracking-tight">PGR</span>
          </Link>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl mx-6">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-gray-50 text-sm hover:bg-white"
              />
            </div>
          </form>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-4">
            <Link to="/" className={`text-base font-medium hover:text-blue-600 ${isActive('/') ? 'text-blue-600' : 'text-gray-700'}`}>Home</Link>
            <Link to="/products" className={`text-base font-medium hover:text-blue-600 ${isActive('/products') ? 'text-blue-600' : 'text-gray-700'}`}>Products</Link>
            <Link to="/categories" className={`text-base font-medium hover:text-blue-600 ${isActive('/categories') ? 'text-blue-600' : 'text-gray-700'}`}>Categories</Link>
            <Link to="/offers" className={`text-base font-medium hover:text-blue-600 ${isActive('/offers') ? 'text-blue-600' : 'text-gray-700'}`}>Offers</Link>
            <Link to="/about" className={`text-base font-medium hover:text-blue-600 ${isActive('/about') ? 'text-blue-600' : 'text-gray-700'}`}>About</Link>
            <Link to="/contact" className={`text-base font-medium hover:text-blue-600 ${isActive('/contact') ? 'text-blue-600' : 'text-gray-700'}`}>Contact</Link>

            {/* Admin Links */}
            {user?.role === 'admin' && (
              <>
                <Link to="/dashboard" className="flex items-center gap-1 text-base font-medium text-gray-700 hover:text-blue-600">
                  <BarChart3 className="w-4 h-4" /> Dashboard
                </Link>
                <Link to="/inventory" className="flex items-center gap-1 text-base font-medium text-gray-700 hover:text-blue-600">
                  <Package className="w-4 h-4" /> Inventory
                </Link>
                <Link to="/admin/orders" className="flex items-center gap-1 text-base font-medium text-gray-700 hover:text-blue-600">
                  <Package className="w-4 h-4" /> Orders
                </Link>
                <Link to="/billing" className="flex items-center gap-1 text-base font-medium text-gray-700 hover:text-blue-600">
                  <QrCode className="w-4 h-4" /> Billing
                </Link>
              </>
            )}
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            {user && user.role !== 'admin' && (
              <>
                <Link to="/track-order" className="relative">
                  <Package className="w-6 h-6 text-gray-700 hover:text-blue-600" />
                </Link>
                <Link to="/wishlist" className="relative">
                  <Heart className="w-6 h-6 text-gray-700 hover:text-red-600" />
                  {wishlistItems.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1.5">{wishlistItems.length}</span>
                  )}
                </Link>
                <Link to="/cart" className="relative">
                  <ShoppingCart className="w-6 h-6 text-gray-700 hover:text-blue-600" />
                  {totalItems > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1.5">{totalItems}</span>
                  )}
                </Link>
              </>
            )}

            {user ? (
              <>
                <span className="text-sm font-medium text-gray-800 truncate max-w-[150px]">
                  Welcome, {user.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm font-semibold"
                >
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-semibold">
                <User className="w-4 h-4 inline-block mr-1" /> Login
              </Link>
            )}
          </div>

          {/* Mobile menu toggle */}
          <div className="lg:hidden flex items-center space-x-2">
            {user?.role !== 'admin' && (
              <>
                <Link to="/track-order" className="relative">
                  <Package className="w-6 h-6 text-gray-700" />
                </Link>
                <Link to="/wishlist" className="relative">
                  <Heart className="w-6 h-6 text-gray-700" />
                  {wishlistItems.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1.5">{wishlistItems.length}</span>
                  )}
                </Link>
                <Link to="/cart" className="relative">
                  <ShoppingCart className="w-6 h-6 text-gray-700" />
                  {totalItems > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1.5">{totalItems}</span>
                  )}
                </Link>
              </>
            )}
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 px-4 py-4 space-y-2">
          {/* Search input mobile */}
          <form onSubmit={handleSearch}>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </form>

          {/* Nav links */}
          {['/', '/products', '/categories', '/offers', '/about', '/contact'].map((path) => (
            <Link
              key={path}
              to={path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block text-base px-2 py-2 rounded-lg hover:bg-gray-100 ${isActive(path) ? 'text-blue-600' : 'text-gray-800'}`}
            >
              {path === '/' ? 'Home' : path.slice(1).charAt(0).toUpperCase() + path.slice(2)}
            </Link>
          ))}

          {/* Admin Links */}
          {user?.role === 'admin' && (
            <>
              <Link to="/dashboard" className="flex items-center gap-2 text-base font-medium text-gray-700 hover:text-blue-600">
                <BarChart3 className="w-4 h-4" /> Dashboard
              </Link>
              <Link to="/inventory" className="flex items-center gap-2 text-base font-medium text-gray-700 hover:text-blue-600">
                <Package className="w-4 h-4" /> Inventory
              </Link>
              <Link to="/admin/orders" className="flex items-center gap-2 text-base font-medium text-gray-700 hover:text-blue-600">
                <Package className="w-4 h-4" /> Orders
              </Link>
              <Link to="/billing" className="flex items-center gap-2 text-base font-medium text-gray-700 hover:text-blue-600">
                <QrCode className="w-4 h-4" /> Billing
              </Link>
            </>
          )}

          {/* Auth Buttons */}
          {user ? (
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 w-full justify-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-base font-semibold mt-4"
            >
              <LogOut className="w-5 h-5" /> Logout
            </button>
          ) : (
            <>
              <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}
                className="block w-full text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-medium">
                Login
              </Link>
              <Link to="/signup" onClick={() => setIsMobileMenuOpen(false)}
                className="block w-full text-center border border-blue-600 text-blue-600 py-2 rounded-lg hover:bg-blue-50 font-medium mt-2">
                Sign Up
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
