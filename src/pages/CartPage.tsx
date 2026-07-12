import React from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Trash2, Plus, Minus, ArrowLeft, ShieldCheck } from 'lucide-react';

interface CartPageProps {
  onNavigate: (view: 'home' | 'shop' | 'cart' | 'wishlist' | 'account' | 'admin' | 'checkout' | 'privacy' | 'terms') => void;
  onSelectProduct: (productId: string) => void;
}

export const CartPage: React.FC<CartPageProps> = ({ onNavigate, onSelectProduct }) => {
  const { cart, updateCartQuantity, removeFromCart, clearCart } = useApp();

  // Calculate Subtotal
  const subtotal = cart.reduce((sum, item) => {
    const finalPrice = item.product.discountPrice || item.product.price;
    return sum + (finalPrice * item.quantity);
  }, 0);

  // Convert number to Bangla digits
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

  if (cart.length === 0) {
    return (
      <div className="bg-black text-white py-24 text-center font-sans px-4">
        <div className="max-w-md mx-auto">
          <ShoppingBag className="h-16 w-16 text-yellow-500 mx-auto mb-4 animate-bounce" />
          <h3 className="text-lg font-bold text-white mb-2">আপনার শপিং ব্যাগ বর্তমানে সম্পূর্ণ খালি!</h3>
          <p className="text-xs text-gray-500 mb-8 leading-relaxed">
            কোনো আইটেম যুক্ত করা হয়নি। আমাদের চমৎকার প্রিমিয়াম আবায়া ও থ্রি-পিস কালেকশনগুলো এক্সপ্লোর করতে শপে ফিরে যান।
          </p>
          <button
            onClick={() => onNavigate('shop')}
            className="bg-gradient-to-r from-yellow-600 to-yellow-400 text-black text-xs font-extrabold uppercase py-3 px-8 rounded-xl cursor-pointer"
          >
            কেনাকাটা শুরু করুন
          </button>
        </div>
      </div>
    );
  }

  return (
    <div id="cartpage-root" className="bg-black text-white py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-500 mb-8 border-b border-zinc-900 pb-3">
          আমার শপিং ব্যাগ (কার্ট)
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Cart Items List (8 Columns) */}
          <div className="lg:col-span-8 space-y-4">
            
            <div className="bg-zinc-950/60 border border-zinc-900 rounded-3xl p-6 space-y-4">
              <div className="flex justify-between items-center border-b border-zinc-900 pb-3">
                <span className="text-xs text-gray-400">পণ্য তালিকা</span>
                <button
                  onClick={clearCart}
                  className="text-red-500 hover:text-red-400 text-xs font-semibold cursor-pointer"
                >
                  কার্ট খালি করুন
                </button>
              </div>

              <div className="divide-y divide-zinc-900">
                {cart.map((item, idx) => {
                  const finalPrice = item.product.discountPrice || item.product.price;
                  return (
                    <div key={idx} className="py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs">
                      
                      {/* Product Thumbnail & selection */}
                      <div 
                        onClick={() => onSelectProduct(item.product.id)}
                        className="flex gap-4 items-center cursor-pointer group"
                      >
                        <img 
                          src={item.product.images[0]} 
                          alt={item.product.name} 
                          referrerPolicy="no-referrer"
                          className="w-16 h-20 object-cover object-top rounded-xl border border-zinc-800 shrink-0" 
                        />
                        <div>
                          <h4 className="text-white font-bold text-sm sm:text-base group-hover:text-yellow-400 transition-colors line-clamp-1">{item.product.name}</h4>
                          <p className="text-[10px] text-gray-500 mt-1">ক্যাটাগরি: {item.product.category}</p>
                          <p className="text-[10px] text-yellow-500 font-bold mt-1">সাইজ: {item.selectedSize} | কালার: {item.selectedColor}</p>
                        </div>
                      </div>

                      {/* Quantity Controls and Subtotal */}
                      <div className="flex justify-between sm:justify-end items-center gap-6 w-full sm:w-auto">
                        
                        {/* Quantity selector */}
                        <div className="flex items-center gap-2 bg-black border border-zinc-850 p-1.5 rounded-lg">
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                            className="p-1 hover:bg-zinc-900 rounded cursor-pointer text-gray-400 hover:text-white"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center font-bold font-mono">{toBanglaNum(item.quantity)}</span>
                          <button
                            onClick={() => {
                              if (item.quantity >= item.product.stock) {
                                alert(`দুঃখিত, এই পণ্যের সর্বোচ্চ স্টক সীমা ${item.product.stock} টি পর্যন্ত!`);
                                return;
                              }
                              updateCartQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1);
                            }}
                            className="p-1 hover:bg-zinc-900 rounded cursor-pointer text-gray-400 hover:text-white"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        {/* Price Recap */}
                        <div className="text-right">
                          <p className="font-bold text-yellow-400 text-sm font-mono">{formatPrice(finalPrice * item.quantity)}</p>
                          <p className="text-[9px] text-gray-500 mt-0.5">একক মূল্য: {formatPrice(finalPrice)}</p>
                        </div>

                        {/* Delete Button */}
                        <button
                          onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                          className="text-red-500 hover:text-red-400 p-2 hover:bg-zinc-900/40 rounded-xl cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>

                      </div>

                    </div>
                  );
                })}
              </div>
            </div>

            {/* Back action */}
            <button
              onClick={() => onNavigate('shop')}
              className="bg-transparent hover:text-yellow-400 text-gray-400 text-xs font-bold py-2.5 px-1 flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              কেনাকাটা অব্যাহত রাখুন
            </button>

          </div>

          {/* Right: Checkout Sidebar summary (4 Columns) */}
          <div className="lg:col-span-4 bg-zinc-950/60 border border-zinc-900 p-6 rounded-3xl space-y-6">
            <h3 className="text-sm font-bold text-yellow-500 border-b border-zinc-900 pb-2 mb-4">অর্ডার অর্ডার সামারি</h3>

            <div className="space-y-4 text-xs">
              <div className="flex justify-between text-gray-400">
                <span>মোট আইটেম সংখ্যা:</span>
                <span className="font-bold text-white font-mono">{toBanglaNum(cart.reduce((sum, i) => sum + i.quantity, 0))} টি</span>
              </div>
              
              <div className="flex justify-between text-gray-400">
                <span>পণ্যের মোট মূল্য (Subtotal):</span>
                <span className="font-bold text-white font-mono">{formatPrice(subtotal)}</span>
              </div>

              <div className="h-px bg-zinc-900 my-4" />

              <div className="flex justify-between text-sm font-extrabold text-yellow-400">
                <span>মোট বিল (Subtotal):</span>
                <span className="font-mono text-base">{formatPrice(subtotal)}</span>
              </div>

              <p className="text-[10px] text-gray-500 leading-relaxed pt-2">
                * ডেলিভারি চার্জ এবং কোনো অতিরিক্ত ডিসকাউন্ট কুপন কোড পরবর্তী "চেকআউট" পেজে হিসাব করা হবে।
              </p>

              {/* Checkout CTA */}
              <button
                onClick={() => onNavigate('checkout')}
                className="w-full bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-400 text-black font-extrabold py-3.5 rounded-xl cursor-pointer hover:from-yellow-500 hover:to-yellow-300 shadow-lg shadow-yellow-500/5 transition-all text-center flex items-center justify-center gap-2"
              >
                <ShieldCheck className="h-5 w-5" />
                অর্ডার করতে এগিয়ে যান
              </button>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
