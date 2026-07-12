import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { LiveChat } from './components/LiveChat';

// Pages
import { Homepage } from './pages/Homepage';
import { ShopPage } from './pages/ShopPage';
import { CartPage } from './pages/CartPage';
import { AccountPage } from './pages/AccountPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { ProductDetailPage } from './pages/ProductDetailPage';

// Icons for Wishlist
import { Heart, ShoppingCart, Trash2, ArrowRight, ShieldCheck, FileText, Scale } from 'lucide-react';

type ViewState = 'home' | 'shop' | 'cart' | 'wishlist' | 'account' | 'admin' | 'checkout' | 'privacy' | 'terms' | 'detail';

const AppContent: React.FC = () => {
  const { products, wishlist, toggleWishlist, addToCart, website } = useApp();
  
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Scroll to top on page navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView, selectedProductId]);

  const handleNavigate = (view: 'home' | 'shop' | 'cart' | 'wishlist' | 'account' | 'admin' | 'checkout' | 'privacy' | 'terms') => {
    setCurrentView(view);
  };

  const handleSelectProduct = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentView('detail');
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  // Filter wishlist products
  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  // Convert numbers to Bangla digits
  const toBanglaNum = (num: number | string) => {
    const banglaDigits: { [key: string]: string } = {
      '0': '০', '1': '১', '2': '২', '3': '৩', '4': '৪',
      '5': '৫', '6': '৬', '7': '৭', '8': '৮', '9': '৯'
    };
    return num.toString().split('').map(digit => banglaDigits[digit] || digit).join('');
  };

  const formatPrice = (amount: number) => {
    return amount.toLocaleString('bn-BD') + '৳';
  };

  return (
    <div className="bg-black text-white min-h-screen flex flex-col font-sans selection:bg-yellow-500 selection:text-black">
      
      {/* Dynamic Header */}
      <Navbar 
        currentView={currentView} 
        onNavigate={handleNavigate} 
        onSearch={handleSearch} 
      />

      {/* Main Container Stage */}
      <main className="flex-grow">
        {(() => {
          switch (currentView) {
            case 'home':
              return (
                <Homepage 
                  onNavigate={handleNavigate} 
                  onSelectProduct={handleSelectProduct} 
                  onSearch={handleSearch}
                />
              );

            case 'shop':
              return (
                <ShopPage 
                  onNavigate={handleNavigate} 
                  onSelectProduct={handleSelectProduct} 
                  initialSearchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery('')}
                />
              );

            case 'cart':
              return (
                <CartPage 
                  onNavigate={handleNavigate} 
                  onSelectProduct={handleSelectProduct} 
                />
              );

            case 'detail':
              return (
                <ProductDetailPage 
                  productId={selectedProductId} 
                  onNavigate={handleNavigate} 
                  onSelectProduct={handleSelectProduct} 
                />
              );

            case 'checkout':
              return (
                <CheckoutPage 
                  onNavigate={handleNavigate} 
                />
              );

            case 'account':
              return (
                <AccountPage 
                  onNavigate={handleNavigate} 
                />
              );

            case 'admin':
              return (
                <AdminDashboard />
              );

            case 'privacy':
              return (
                <div id="privacy-view" className="py-16 bg-black text-white font-sans">
                  <div className="max-w-4xl mx-auto px-4">
                    <div className="text-center mb-10">
                      <FileText className="h-12 w-12 text-yellow-500 mx-auto mb-3" />
                      <h2 className="font-serif text-2xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-500">
                        গোপনীয়তা নীতি (Privacy Policy)
                      </h2>
                      <div className="h-0.5 w-12 bg-yellow-500 mx-auto mt-4" />
                    </div>
                    <div className="bg-zinc-950 border border-zinc-900 rounded-3xl p-6 sm:p-10 text-xs sm:text-sm text-gray-300 leading-relaxed space-y-4 whitespace-pre-line font-light">
                      {website.privacyPolicy || 'আমাদের সাথে থাকার জন্য ধন্যবাদ। আপনার ব্যক্তিগত তথ্যের সুরক্ষা এবং গোপনীয়তা বজায় রাখা আমাদের সর্বোচ্চ লক্ষ্য।'}
                    </div>
                  </div>
                </div>
              );

            case 'terms':
              return (
                <div id="terms-view" className="py-16 bg-black text-white font-sans">
                  <div className="max-w-4xl mx-auto px-4">
                    <div className="text-center mb-10">
                      <Scale className="h-12 w-12 text-yellow-500 mx-auto mb-3" />
                      <h2 className="font-serif text-2xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-500">
                        ব্যবহারের শর্তাবলী (Terms & Conditions)
                      </h2>
                      <div className="h-0.5 w-12 bg-yellow-500 mx-auto mt-4" />
                    </div>
                    <div className="bg-zinc-950 border border-zinc-900 rounded-3xl p-6 sm:p-10 text-xs sm:text-sm text-gray-300 leading-relaxed space-y-4 whitespace-pre-line font-light">
                      {website.termsConditions || 'Luxury Fashion প্ল্যাটফর্ম ব্যবহারের শর্তাবলী এখানে বর্ণিত হলো। আমাদের ক্যাটালগ থেকে শপিং করার মাধ্যমে আপনি এই নীতিমালাগুলো মেনে নিয়েছেন বলে গণ্য হবেন।'}
                    </div>
                  </div>
                </div>
              );

            case 'wishlist':
              return (
                <div id="wishlist-view" className="bg-black text-white py-12 font-sans">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-500 mb-8 border-b border-zinc-900 pb-3">
                      আমার পছন্দের তালিকা (Wishlist)
                    </h2>

                    {wishlistedProducts.length === 0 ? (
                      <div className="py-24 text-center">
                        <Heart className="h-16 w-16 text-yellow-500/20 mx-auto mb-4 animate-pulse" />
                        <h3 className="text-lg font-bold text-gray-400 mb-2">আপনার পছন্দের তালিকায় কোনো পণ্য নেই!</h3>
                        <p className="text-xs text-gray-500 mb-8 max-w-sm mx-auto">
                          আমাদের প্রিমিয়াম ক্যাটালগে ফিরে যান এবং পছন্দের ডিজাইনে থাকা "হার্ট" আইকনে ক্লিক করে উইশলিস্টে যুক্ত করুন।
                        </p>
                        <button
                          onClick={() => handleNavigate('shop')}
                          className="bg-gradient-to-r from-yellow-600 to-yellow-400 text-black text-xs font-extrabold uppercase py-3.5 px-8 rounded-xl cursor-pointer"
                        >
                          কালেকশন দেখুন
                        </button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                        {wishlistedProducts.map((prod) => {
                          const finalPrice = prod.discountPrice || prod.price;
                          return (
                            <div 
                              key={prod.id}
                              className="group bg-zinc-900/40 rounded-2xl overflow-hidden border border-zinc-850 hover:border-yellow-500/20 transition-all flex flex-col justify-between h-full relative"
                            >
                              {/* Image section */}
                              <div 
                                onClick={() => handleSelectProduct(prod.id)}
                                className="aspect-[4/5] bg-neutral-950 overflow-hidden cursor-pointer"
                              >
                                <img src={prod.images[0]} alt={prod.name} referrerPolicy="no-referrer" className="w-full h-full object-cover object-top group-hover:scale-102 transition-transform duration-300" />
                              </div>

                              {/* Remove cross */}
                              <button
                                onClick={() => toggleWishlist(prod.id)}
                                className="absolute top-2 right-2 bg-black/80 hover:bg-red-600 hover:text-white text-gray-400 p-2 rounded-full cursor-pointer transition-colors"
                                title="তালিকা থেকে বাদ দিন"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>

                              {/* Details */}
                              <div className="p-4 flex-1 flex flex-col justify-between text-xs">
                                <div>
                                  <span className="text-[10px] text-gray-500 uppercase font-bold">{prod.category}</span>
                                  <h4 
                                    onClick={() => handleSelectProduct(prod.id)}
                                    className="font-bold text-gray-200 mt-1 line-clamp-1 hover:text-yellow-400 cursor-pointer transition-colors"
                                  >
                                    {prod.name}
                                  </h4>
                                  <p className="text-yellow-500 font-bold mt-1 font-mono">{formatPrice(finalPrice)}</p>
                                </div>

                                {/* Add to Cart directly */}
                                <button
                                  onClick={() => {
                                    addToCart(prod, 1, prod.sizes[0] || 'M', prod.colors[0] || 'ব্ল্যাক');
                                    alert('পণ্যটি সফলভাবে শপিং ব্যাগে যুক্ত করা হয়েছে!');
                                  }}
                                  className="w-full mt-4 bg-zinc-950 hover:bg-yellow-500 hover:text-black border border-zinc-800 hover:border-yellow-500 text-gray-300 font-bold py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer text-[11px]"
                                >
                                  <ShoppingCart className="h-3.5 w-3.5" />
                                  ব্যাগে যোগ করুন
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              );

            default:
              return (
                <Homepage 
                  onNavigate={handleNavigate} 
                  onSelectProduct={handleSelectProduct} 
                />
              );
          }
        })()}
      </main>

      {/* Floating Customer Helpdesk and WhatsApp channels */}
      <WhatsAppButton />
      <LiveChat />

      {/* Footer Area */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
