import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Star, Heart, ShoppingBag, ArrowRight, Play, Info, Share2, Clipboard, ArrowRightLeft, ShieldCheck, HelpCircle } from 'lucide-react';

interface ProductDetailPageProps {
  productId: string;
  onNavigate: (view: 'home' | 'shop' | 'cart' | 'wishlist' | 'account' | 'admin' | 'checkout' | 'privacy' | 'terms') => void;
  onSelectProduct: (productId: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ productId, onNavigate, onSelectProduct }) => {
  const { products, addToCart, wishlist, toggleWishlist, addReview } = useApp();
  
  const product = products.find(p => p.id === productId);

  // Fallback to first product if none found
  const activeProduct = product || products[0];

  const [activeImage, setActiveImage] = useState(activeProduct.images[0]);
  const [selectedSize, setSelectedSize] = useState(activeProduct.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState(activeProduct.colors[0] || 'ব্ল্যাক');
  const [quantity, setQuantity] = useState(1);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [compared, setCompared] = useState(false);

  // Review Form States
  const [revName, setRevName] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');
  const [revSuccess, setRevSuccess] = useState(false);

  if (!activeProduct) {
    return <div className="py-24 text-center text-white">দুঃখিত, কোনো প্রোডাক্ট পাওয়া যায়নি!</div>;
  }

  const isWishlisted = wishlist.includes(activeProduct.id);
  const discountPercent = activeProduct.discountPrice 
    ? Math.round(((activeProduct.price - activeProduct.discountPrice) / activeProduct.price) * 100) 
    : 0;

  const handleShare = () => {
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  const handleAddToCart = () => {
    addToCart(activeProduct, quantity, selectedSize, selectedColor);
  };

  const handleBuyNow = () => {
    addToCart(activeProduct, quantity, selectedSize, selectedColor);
    onNavigate('checkout');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (revName.trim() && revComment.trim()) {
      addReview(activeProduct.id, revRating, revComment, revName);
      setRevName('');
      setRevComment('');
      setRevSuccess(true);
      setTimeout(() => setRevSuccess(false), 4000);
    }
  };

  // Filter Related Products of same category
  const related = products
    .filter(p => p.category === activeProduct.category && p.id !== activeProduct.id)
    .slice(0, 4);

  const formatPrice = (amount: number) => {
    return amount.toLocaleString('bn-BD') + '৳';
  };

  const toBanglaNum = (num: number | string) => {
    const banglaDigits: { [key: string]: string } = {
      '0': '০', '1': '১', '2': '২', '3': '৩', '4': '৪',
      '5': '৫', '6': '৬', '7': '৭', '8': '৮', '9': '৯'
    };
    return num.toString().split('').map(digit => banglaDigits[digit] || digit).join('');
  };

  return (
    <div id="product-detail-root" className="bg-black text-white py-10 font-sans">
      
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-xs text-gray-500">
        <span className="cursor-pointer hover:text-yellow-400" onClick={() => onNavigate('home')}>হোমপেজ</span>
        <span className="mx-2">/</span>
        <span className="cursor-pointer hover:text-yellow-400" onClick={() => onNavigate('shop')}>সকল ফ্যাশন</span>
        <span className="mx-2">/</span>
        <span className="cursor-pointer hover:text-yellow-400">{activeProduct.category}</span>
        <span className="mx-2">/</span>
        <span className="text-gray-300 font-medium">{activeProduct.name}</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Image & Video Gallery Columns (Left 6 Columns) */}
          <div className="lg:col-span-6 space-y-4">
            
            {/* Main Stage */}
            <div className="bg-neutral-950 aspect-[4/5] rounded-3xl overflow-hidden border border-zinc-850 relative group">
              {isVideoPlaying && activeProduct.videoUrl ? (
                <div className="w-full h-full relative">
                  <video
                    src={activeProduct.videoUrl}
                    controls
                    autoPlay
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => setIsVideoPlaying(false)}
                    className="absolute top-4 right-4 bg-black/80 hover:bg-black text-white text-xs font-bold py-1.5 px-3 rounded-md cursor-pointer"
                  >
                    ছবিতে ফিরে যান
                  </button>
                </div>
              ) : (
                <>
                  <img
                    src={activeImage}
                    alt={activeProduct.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-120 cursor-zoom-in"
                  />
                  
                  {/* Top Discount tag */}
                  {discountPercent > 0 && (
                    <span className="absolute top-4 left-4 bg-gradient-to-r from-yellow-600 to-yellow-400 text-black text-xs font-black py-1 px-3.5 rounded-lg shadow-xl">
                      {toBanglaNum(discountPercent)}% মেগা ডিসকাউন্ট
                    </span>
                  )}
                  
                  {/* Play Video Trigger overlay if video exists */}
                  {activeProduct.videoUrl && (
                    <button
                      onClick={() => setIsVideoPlaying(true)}
                      className="absolute bottom-4 right-4 bg-black/80 hover:bg-yellow-500 hover:text-black text-white p-3.5 rounded-full border border-yellow-500/20 shadow-2xl flex items-center justify-center cursor-pointer transition-all hover:scale-105"
                      title="ভিডিও প্লে করুন"
                    >
                      <Play className="h-5 w-5 fill-current" />
                    </button>
                  )}
                </>
              )}
            </div>

            {/* Thumbnail Selection Rows */}
            <div className="flex gap-3">
              {activeProduct.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => { setActiveImage(img); setIsVideoPlaying(false); }}
                  className={`w-20 aspect-[4/5] rounded-xl overflow-hidden border bg-neutral-900 transition-all ${
                    activeImage === img && !isVideoPlaying
                      ? 'border-yellow-500 scale-102 ring-2 ring-yellow-500/20'
                      : 'border-zinc-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumb" referrerPolicy="no-referrer" className="w-full h-full object-cover object-top" />
                </button>
              ))}
              
              {/* Video Thumb trigger if video exists */}
              {activeProduct.videoUrl && (
                <button
                  onClick={() => setIsVideoPlaying(true)}
                  className={`w-20 aspect-[4/5] rounded-xl bg-zinc-900 border transition-all flex flex-col items-center justify-center gap-1 text-gray-400 ${
                    isVideoPlaying ? 'border-yellow-500 bg-yellow-500/5 text-yellow-500' : 'border-zinc-800 hover:text-white'
                  }`}
                >
                  <Play className="h-5 w-5" />
                  <span className="text-[9px] font-bold uppercase tracking-widest">ভিডিও</span>
                </button>
              )}
            </div>
          </div>

          {/* Product Details Columns (Right 6 Columns) */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <span className="bg-yellow-500/10 text-yellow-400 text-xs px-3 py-1 rounded-full border border-yellow-500/10 inline-block mb-3 font-semibold tracking-wider uppercase">
                {activeProduct.category}
              </span>
              
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-white leading-tight mb-2">
                {activeProduct.name}
              </h2>

              {/* Rating and Reviews header */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex text-yellow-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-4 w-4 ${i < Math.floor(activeProduct.rating) ? 'fill-current' : 'text-gray-600'}`} 
                    />
                  ))}
                </div>
                <span className="text-xs text-yellow-400 font-bold">{toBanglaNum(activeProduct.rating)} স্টার রেটিং</span>
                <span className="text-gray-600">|</span>
                <span className="text-xs text-gray-400">({toBanglaNum(activeProduct.reviews.length)} টি রিভিউ)</span>
              </div>

              {/* Pricing tags */}
              <div className="bg-zinc-950/40 p-4 border border-yellow-500/5 rounded-2xl flex items-baseline gap-4 mb-6">
                {activeProduct.discountPrice ? (
                  <>
                    <span className="text-2xl sm:text-3xl font-extrabold text-yellow-400">
                      {formatPrice(activeProduct.discountPrice)}
                    </span>
                    <span className="text-sm text-gray-500 line-through">
                      {formatPrice(activeProduct.price)}
                    </span>
                    <span className="text-xs bg-red-600/10 text-red-500 font-bold px-2.5 py-1 rounded-md">
                      ডিসকাউন্ট অফার!
                    </span>
                  </>
                ) : (
                  <span className="text-2xl sm:text-3xl font-bold text-white">
                    {formatPrice(activeProduct.price)}
                  </span>
                )}
              </div>

              {/* Product Brief Description */}
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light mb-6">
                {activeProduct.description}
              </p>

              {/* Size Selector */}
              <div className="mb-5">
                <div className="flex justify-between items-center mb-2.5">
                  <span className="text-xs font-semibold text-gray-200">উপযুক্ত সাইজ নির্বাচন করুন:</span>
                  <button 
                    onClick={() => onNavigate('home')} 
                    className="text-[10px] text-yellow-500 underline hover:text-yellow-400"
                  >
                    সাইজ গাইডলাইন
                  </button>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {activeProduct.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-1.5 px-4 rounded-xl text-xs font-extrabold transition-all border cursor-pointer ${
                        selectedSize === size
                          ? 'bg-yellow-500 text-black border-yellow-500'
                          : 'bg-zinc-950 border-zinc-800 text-gray-300 hover:border-yellow-500/30'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selector */}
              <div className="mb-6">
                <span className="text-xs font-semibold text-gray-200 block mb-2.5">পছন্দের রঙ নির্বাচন করুন:</span>
                <div className="flex flex-wrap gap-2.5">
                  {activeProduct.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`py-1.5 px-4.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                        selectedColor === color
                          ? 'bg-gradient-to-r from-yellow-600 to-yellow-400 text-black border-yellow-400'
                          : 'bg-zinc-950 border-zinc-850 text-gray-300 hover:border-yellow-500/20'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Selector & Stock Status */}
              <div className="flex flex-wrap items-center gap-5 mb-8">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-gray-500">পরিমাণ:</span>
                  <div className="flex items-center bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden py-1 px-1.5">
                    <button
                      onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                      className="w-8 h-8 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-sm flex items-center justify-center cursor-pointer"
                    >
                      -
                    </button>
                    <span className="w-12 text-center text-xs font-bold font-mono">
                      {toBanglaNum(quantity)}
                    </span>
                    <button
                      onClick={() => setQuantity(prev => Math.min(activeProduct.stock, prev + 1))}
                      className="w-8 h-8 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-sm flex items-center justify-center cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="text-xs">
                  <p className="text-gray-500 mb-1.5">স্টক বর্তমান অবস্থা:</p>
                  {activeProduct.stock === 0 ? (
                    <span className="bg-red-600/10 text-red-500 py-1.5 px-3 rounded-lg border border-red-500/20 font-semibold block text-center">
                      আউট অফ স্টক
                    </span>
                  ) : activeProduct.stock <= 5 ? (
                    <span className="bg-amber-600/10 text-amber-500 py-1.5 px-3 rounded-lg border border-amber-500/20 font-semibold block text-center animate-pulse">
                      স্টক সীমিত ({toBanglaNum(activeProduct.stock)} টি অবশিষ্ট)
                    </span>
                  ) : (
                    <span className="bg-green-700/10 text-green-400 py-1.5 px-3 rounded-lg border border-green-700/20 font-semibold block text-center">
                      স্টক এভেলেবল আছে
                    </span>
                  )}
                </div>
              </div>

            </div>

            {/* Core Action CTAs & Wishlist Comparison Row */}
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                <button
                  onClick={handleAddToCart}
                  disabled={activeProduct.stock === 0}
                  className={`w-full py-3.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    activeProduct.stock === 0
                      ? 'bg-zinc-900 border border-zinc-800 text-gray-600 cursor-not-allowed'
                      : 'bg-zinc-900 hover:bg-yellow-500/10 text-white border border-yellow-500/20 hover:border-yellow-500/55'
                  }`}
                >
                  <ShoppingBag className="h-4.5 w-4.5" />
                  শপিং ব্যাগে যোগ করুন
                </button>
                <button
                  onClick={handleBuyNow}
                  disabled={activeProduct.stock === 0}
                  className={`w-full py-3.5 rounded-xl text-xs font-black flex items-center justify-center gap-1 transition-all cursor-pointer ${
                    activeProduct.stock === 0
                      ? 'bg-zinc-850 text-gray-700 cursor-not-allowed'
                      : 'bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-400 text-black hover:from-yellow-500 hover:to-yellow-300 shadow-xl shadow-yellow-500/5'
                  }`}
                >
                  এখনি অর্ডার করুন
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              {/* Secondary Actions */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-900 pt-4 text-xs text-gray-400">
                <div className="flex gap-4">
                  <button 
                    onClick={() => toggleWishlist(activeProduct.id)}
                    className="flex items-center gap-1.5 hover:text-yellow-500 transition-colors cursor-pointer"
                  >
                    <Heart className="h-4 w-4" fill={isWishlisted ? '#EAB308' : 'none'} stroke={isWishlisted ? '#EAB308' : 'currentColor'} />
                    {isWishlisted ? 'পছন্দের তালিকায় সংরক্ষিত' : 'উইশলিস্টে রাখুন'}
                  </button>
                  <button 
                    onClick={() => { setCompared(true); setTimeout(() => setCompared(false), 2500); }}
                    className="flex items-center gap-1.5 hover:text-yellow-500 transition-colors cursor-pointer"
                  >
                    <ArrowRightLeft className="h-4 w-4" />
                    {compared ? 'তুলনা করা হচ্ছে...' : 'অন্য পণ্যের সাথে তুলনা করুন'}
                  </button>
                </div>

                <div className="relative">
                  <button 
                    onClick={handleShare}
                    className="flex items-center gap-1.5 hover:text-yellow-500 transition-colors cursor-pointer"
                  >
                    <Share2 className="h-4 w-4" />
                    {copiedLink ? 'লিংক কপি হয়েছে!' : 'বন্ধুদের সাথে শেয়ার করুন'}
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Product Fabric Details / Care Guidelines (Tabs/Accordion representation) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 border-t border-zinc-900 pt-10">
          <div className="bg-zinc-950/40 p-6 rounded-2xl border border-zinc-900">
            <h3 className="text-yellow-500 font-bold text-sm mb-4 flex items-center gap-1.5">
              <Info className="h-4.5 w-4.5" />
              ফেব্রিক ডিটেইলস ও উপাদান
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
              {activeProduct.fabricDetails}
            </p>
          </div>
          <div className="bg-zinc-950/40 p-6 rounded-2xl border border-zinc-900">
            <h3 className="text-yellow-500 font-bold text-sm mb-4 flex items-center gap-1.5">
              <ShieldCheck className="h-4.5 w-4.5" />
              যত্ন ও ইস্ত্রি নির্দেশনা (Care Instructions)
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
              {activeProduct.careInstructions}
            </p>
          </div>
        </div>

        {/* Customer Reviews & Feedback Submission Form */}
        <div className="border-t border-zinc-900 pt-12 mb-16">
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-yellow-400 mb-8">
            গ্রাহক পর্যালোচনা ও রিভিউ ({toBanglaNum(activeProduct.reviews.length)})
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Reviews display list */}
            <div className="lg:col-span-7 space-y-4">
              {activeProduct.reviews.length === 0 ? (
                <div className="p-10 bg-zinc-950/40 border border-zinc-900 text-center rounded-2xl">
                  <HelpCircle className="h-10 w-10 text-gray-600 mx-auto mb-3" />
                  <p className="text-xs text-gray-400">এই প্রোডাক্টের উপর এখনো কোনো কাস্টমার রিভিউ দেওয়া হয়নি। প্রথম রিভিউটি দিন!</p>
                </div>
              ) : (
                activeProduct.reviews.map((rev) => (
                  <div key={rev.id} className="bg-zinc-950/40 border border-zinc-900 p-5 rounded-2xl space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-yellow-500">{rev.customerName}</span>
                      <span className="text-[10px] text-gray-500">{toBanglaNum(rev.date)}</span>
                    </div>
                    <div className="flex text-yellow-500">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`h-3 w-3 ${i < rev.rating ? 'fill-current' : 'text-gray-600'}`} />
                      ))}
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed italic">
                      "{rev.comment}"
                    </p>
                  </div>
                ))
              )}
            </div>

            {/* Review creation form */}
            <div className="lg:col-span-5 bg-zinc-950/60 border border-zinc-900 p-6 rounded-2xl h-fit">
              <h4 className="text-white font-bold text-sm mb-4">একটি রিভিউ লিখুন</h4>
              
              {revSuccess && (
                <div className="p-3 bg-green-700/10 text-green-400 border border-green-700/20 text-xs rounded-xl mb-4 animate-pulse">
                  ✔ ধন্যবাদ! আপনার মূল্যবান রিভিউটি সফলভাবে যুক্ত হয়েছে।
                </div>
              )}

              <form onSubmit={handleReviewSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="text-gray-400 block mb-1.5">আপনার নাম:</label>
                  <input
                    type="text"
                    required
                    value={revName}
                    onChange={(e) => setRevName(e.target.value)}
                    placeholder="নাম লিখুন..."
                    className="w-full bg-black border border-zinc-800 focus:outline-none focus:border-yellow-500/50 rounded-xl py-2.5 px-3.5 text-white"
                  />
                </div>
                <div>
                  <label className="text-gray-400 block mb-1.5">রেটিং দিন:</label>
                  <select
                    value={revRating}
                    onChange={(e) => setRevRating(Number(e.target.value))}
                    className="w-full bg-black border border-zinc-800 focus:outline-none focus:border-yellow-500/50 rounded-xl py-2.5 px-3.5 text-white cursor-pointer"
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ (৫ স্টার)</option>
                    <option value={4}>⭐⭐⭐⭐ (৪ স্টার)</option>
                    <option value={3}>⭐⭐⭐ (৩ স্টার)</option>
                    <option value={2}>⭐⭐ (২ স্টার)</option>
                    <option value={1}>⭐ (১ স্টার)</option>
                  </select>
                </div>
                <div>
                  <label className="text-gray-400 block mb-1.5">মন্তব্য:</label>
                  <textarea
                    rows={4}
                    required
                    value={revComment}
                    onChange={(e) => setRevComment(e.target.value)}
                    placeholder="আপনার মতামত বিস্তারিত লিখুন..."
                    className="w-full bg-black border border-zinc-800 focus:outline-none focus:border-yellow-500/50 rounded-xl py-2.5 px-3.5 text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-yellow-600 to-yellow-400 text-black font-extrabold py-3.5 rounded-xl cursor-pointer hover:from-yellow-500 hover:to-yellow-300 transition-all uppercase tracking-wider"
                >
                  রিভিউ সাবমিট করুন
                </button>
              </form>
            </div>

          </div>
        </div>

        {/* Related Products Showcase */}
        {related.length > 0 && (
          <div className="border-t border-zinc-900 pt-12">
            <h3 className="font-serif text-lg sm:text-xl font-bold text-yellow-400 mb-8 text-center sm:text-left">
              সম্পর্কিত কালেকশন (Related Products)
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {related.map((prod) => (
                <div 
                  key={prod.id}
                  onClick={() => { onSelectProduct(prod.id); setActiveImage(prod.images[0]); }}
                  className="group bg-zinc-900/40 rounded-xl overflow-hidden border border-zinc-850 hover:border-yellow-500/20 transition-all flex flex-col justify-between h-full cursor-pointer"
                >
                  <div className="aspect-[4/5] overflow-hidden bg-neutral-950 relative">
                    <img src={prod.images[0]} alt={prod.name} referrerPolicy="no-referrer" className="w-full h-full object-cover object-top group-hover:scale-102 transition-transform duration-300" />
                    {prod.discountPrice && (
                      <span className="absolute top-2 left-2 bg-yellow-500 text-black text-[8px] font-black py-0.5 px-1.5 rounded uppercase">
                        ছাড়
                      </span>
                    )}
                  </div>
                  <div className="p-3">
                    <h4 className="text-gray-300 font-semibold text-[11px] line-clamp-1 group-hover:text-yellow-400 transition-colors mb-1">
                      {prod.name}
                    </h4>
                    <p className="text-xs text-yellow-500 font-bold">
                      {formatPrice(prod.discountPrice || prod.price)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
