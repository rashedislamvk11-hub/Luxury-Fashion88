import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Heart, User, Search, Menu, X, ShieldAlert, LogOut } from 'lucide-react';

interface NavbarProps {
  onNavigate: (view: 'home' | 'shop' | 'cart' | 'wishlist' | 'account' | 'admin' | 'checkout' | 'privacy' | 'terms') => void;
  onSearch: (query: string) => void;
  currentView: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, onSearch, currentView }) => {
  const { cart, wishlist, currentUser, isAdminLoggedIn, logoutAdmin, logoutCustomer, website } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
    onNavigate('shop');
    setIsSearchOpen(false);
  };

  const handleCategoryClick = (category: string) => {
    onSearch(category);
    onNavigate('shop');
    setIsMobileMenuOpen(false);
  };

  return (
    <header id="main-nav-header" className="sticky top-0 z-50 bg-black/95 backdrop-blur-md border-b border-yellow-600/20 text-white shadow-xl">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand Name */}
          <div className="flex-shrink-0 cursor-pointer flex flex-col justify-center" onClick={() => onNavigate('home')}>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-600">
              {website.websiteName || 'Luxury Fashion'}
            </h1>
            <p className="text-[9px] uppercase tracking-[0.25em] text-yellow-500 font-light text-center sm:text-left">
              {website.logoSubtext || 'PREMIUM WOMEN\'S FASHION'}
            </p>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-8 text-sm font-medium tracking-wider">
            <button 
              onClick={() => { onSearch(''); onNavigate('home'); }} 
              className={`hover:text-yellow-400 transition-colors py-2 ${currentView === 'home' ? 'text-yellow-400 border-b-2 border-yellow-500' : 'text-gray-200'}`}
            >
              হোমপেজ
            </button>
            <button 
              onClick={() => { onSearch(''); onNavigate('shop'); }} 
              className={`hover:text-yellow-400 transition-colors py-2 ${currentView === 'shop' ? 'text-yellow-400 border-b-2 border-yellow-500' : 'text-gray-200'}`}
            >
              সকল পণ্য
            </button>
            <button 
              onClick={() => handleCategoryClick('প্রিমিয়াম আবায়া')} 
              className="hover:text-yellow-400 text-gray-200 transition-colors py-2"
            >
              প্রিমিয়াম আবায়া
            </button>
            <button 
              onClick={() => handleCategoryClick('লাক্সারি গাউন')} 
              className="hover:text-yellow-400 text-gray-200 transition-colors py-2"
            >
              লাক্সারি গাউন
            </button>
            <button 
              onClick={() => handleCategoryClick('পাকিস্তানি ড্রেস')} 
              className="hover:text-yellow-400 text-gray-200 transition-colors py-2"
            >
              পাকিস্তানি ড্রেস
            </button>
          </nav>

          {/* Icons and Action Menu */}
          <div className="flex items-center space-x-3 sm:space-x-5">
            {/* Search Box Trigger */}
            <div className="relative">
              {isSearchOpen ? (
                <form onSubmit={handleSearchSubmit} className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center bg-zinc-900 border border-yellow-600/40 rounded-full py-1 px-3 w-56 sm:w-64">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="পণ্য খুঁজুন..."
                    className="bg-transparent text-xs text-white focus:outline-none w-full placeholder:text-gray-500"
                    autoFocus
                  />
                  <button type="submit" className="text-yellow-500 hover:text-yellow-400">
                    <Search className="h-4 w-4" />
                  </button>
                  <button type="button" onClick={() => setIsSearchOpen(false)} className="text-gray-400 hover:text-white ml-1">
                    <X className="h-3 w-3" />
                  </button>
                </form>
              ) : (
                <button 
                  onClick={() => setIsSearchOpen(true)}
                  className="p-2 text-gray-300 hover:text-yellow-400 transition-colors"
                  title="অনুসন্ধান"
                >
                  <Search className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Wishlist Icon */}
            <button 
              onClick={() => onNavigate('wishlist')}
              className="p-2 text-gray-300 hover:text-yellow-400 transition-colors relative"
              title="পছন্দের তালিকা"
            >
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 bg-yellow-500 text-black font-bold text-[9px] w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Cart Icon */}
            <button 
              onClick={() => onNavigate('cart')}
              className="p-2 text-gray-300 hover:text-yellow-400 transition-colors relative"
              title="শপিং ব্যাগ"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-gradient-to-r from-yellow-300 to-yellow-600 text-black font-bold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center border border-black">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Account Menu */}
            <button 
              onClick={() => onNavigate('account')}
              className="p-2 text-gray-300 hover:text-yellow-400 transition-colors flex items-center gap-1"
              title={currentUser ? currentUser.name : 'লগইন / রেজিস্টার'}
            >
              <User className="h-5 w-5" />
              {currentUser && (
                <span className="hidden md:inline text-xs max-w-[80px] truncate text-yellow-400">
                  {currentUser.name.split(' ')[0]}
                </span>
              )}
            </button>

            {/* Admin Shield (if logged in or for entry) */}
            <button
              onClick={() => onNavigate('admin')}
              className={`p-2 transition-colors flex items-center gap-1 rounded-md ${
                isAdminLoggedIn ? 'text-yellow-400 bg-yellow-500/10 border border-yellow-500/30' : 'text-gray-400 hover:text-yellow-400'
              }`}
              title="অ্যাডমিন প্যানেল"
            >
              <ShieldAlert className="h-5 w-5" />
              {isAdminLoggedIn && (
                <span className="hidden md:inline text-[10px] font-bold tracking-widest uppercase text-yellow-400">
                  অ্যাডমিন
                </span>
              )}
            </button>

            {/* Mobile Hamburger Menu */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-gray-300 hover:text-yellow-400 transition-colors"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-zinc-950 border-t border-yellow-600/10 px-4 pt-2 pb-6 space-y-3">
          <div className="py-2 border-b border-yellow-600/10 mb-2">
            <p className="text-xs text-yellow-500 font-semibold tracking-wider mb-2">পণ্য ক্যাটাগরি</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                'প্রিমিয়াম আবায়া', 'থ্রি-পিস', 'পাকিস্তানি ড্রেস', 
                'লাক্সারি গাউন', 'পার্টি ওয়্যার', 'ইসলামিক ড্রেস', 'হিজাব কালেকশন'
              ].map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryClick(cat)}
                  className="text-left text-xs py-1.5 px-3 bg-zinc-900 hover:bg-yellow-500/10 hover:text-yellow-400 rounded transition-colors text-gray-300 border border-zinc-800"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <button 
              onClick={() => { onSearch(''); onNavigate('home'); setIsMobileMenuOpen(false); }}
              className="block w-full text-left py-2 px-3 text-sm rounded hover:bg-zinc-900 hover:text-yellow-400 transition-colors"
            >
              হোমপেজ
            </button>
            <button 
              onClick={() => { onSearch(''); onNavigate('shop'); setIsMobileMenuOpen(false); }}
              className="block w-full text-left py-2 px-3 text-sm rounded hover:bg-zinc-900 hover:text-yellow-400 transition-colors"
            >
              সকল পণ্য
            </button>
            <button 
              onClick={() => { onNavigate('wishlist'); setIsMobileMenuOpen(false); }}
              className="block w-full text-left py-2 px-3 text-sm rounded hover:bg-zinc-900 hover:text-yellow-400 transition-colors"
            >
              পছন্দের তালিকা ({wishlist.length})
            </button>
            <button 
              onClick={() => { onNavigate('cart'); setIsMobileMenuOpen(false); }}
              className="block w-full text-left py-2 px-3 text-sm rounded hover:bg-zinc-900 hover:text-yellow-400 transition-colors"
            >
              শপিং ব্যাগ ({cartCount})
            </button>
            <button 
              onClick={() => { onNavigate('account'); setIsMobileMenuOpen(false); }}
              className="block w-full text-left py-2 px-3 text-sm rounded hover:bg-zinc-900 hover:text-yellow-400 transition-colors"
            >
              আমার অ্যাকাউন্ট {currentUser ? `(${currentUser.name.split(' ')[0]})` : ''}
            </button>
            <button 
              onClick={() => { onNavigate('admin'); setIsMobileMenuOpen(false); }}
              className="block w-full text-left py-2 px-3 text-sm rounded text-yellow-400 font-bold bg-yellow-500/5 hover:bg-yellow-500/10 transition-colors border border-yellow-500/20"
            >
              অ্যাডমিন প্যানেল {isAdminLoggedIn ? '✔' : ''}
            </button>
          </div>

          {/* Quick Contact info in Mobile Drawer */}
          <div className="pt-4 border-t border-zinc-900 text-center">
            <p className="text-[10px] text-gray-500">সহায়তার জন্য কল করুন:</p>
            <p className="text-xs text-yellow-500 font-bold">{website.contactPhone}</p>
          </div>
        </div>
      )}
    </header>
  );
};
