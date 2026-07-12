import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { Search, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

interface ShopPageProps {
  onNavigate: (view: 'home' | 'shop' | 'cart' | 'wishlist' | 'account' | 'admin' | 'checkout' | 'privacy' | 'terms') => void;
  onSelectProduct: (productId: string) => void;
  initialSearchQuery?: string;
  onClearSearch?: () => void;
}

export const ShopPage: React.FC<ShopPageProps> = ({ onNavigate, onSelectProduct, initialSearchQuery = '', onClearSearch }) => {
  const { products } = useApp();

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState(initialSearchQuery);

  useEffect(() => {
    setSearchTerm(initialSearchQuery);
  }, [initialSearchQuery]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortOption, setSortOption] = useState<'default' | 'priceLowHigh' | 'priceHighLow' | 'popular'>('default');
  const [filterTag, setFilterTag] = useState<'all' | 'new' | 'best' | 'trending' | 'exclusive'>('all');

  const categories = [
    { key: 'all', label: 'সকল কালেকশন' },
    { key: 'প্রিমিয়াম আবায়া', label: 'প্রিমিয়াম আবায়া' },
    { key: 'থ্রি-পিস', label: 'থ্রি-পিস' },
    { key: 'পাকিস্তানি ড্রেস', label: 'পাকিস্তানি ড্রেস' },
    { key: 'লাক্সারি গাউন', label: 'লাক্সারি গাউন' },
    { key: 'পার্টি ওয়্যার', label: 'পার্টি ওয়্যার' },
    { key: 'ইসলামিক ড্রেস', label: 'ইসলামিক ড্রেস' },
    { key: 'হিজাব কালেকশন', label: 'হিজাব কালেকশন' }
  ];

  // Apply filters and searches
  let filteredList = products.filter(p => {
    // Search matching name or category or fabric
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase().trim()) ||
                         p.category.toLowerCase().includes(searchTerm.toLowerCase().trim()) ||
                         p.fabricDetails.toLowerCase().includes(searchTerm.toLowerCase().trim());
    
    // Category match
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;

    // Filter tags
    const matchesTag = filterTag === 'all' ||
                      (filterTag === 'new' && p.isNewArrival) ||
                      (filterTag === 'best' && p.isBestSeller) ||
                      (filterTag === 'trending' && p.isTrending) ||
                      (filterTag === 'exclusive' && p.isExclusive);

    return matchesSearch && matchesCategory && matchesTag;
  });

  // Apply sorting
  if (sortOption === 'priceLowHigh') {
    filteredList = [...filteredList].sort((a, b) => {
      const pA = a.discountPrice || a.price;
      const pB = b.discountPrice || b.price;
      return pA - pB;
    });
  } else if (sortOption === 'priceHighLow') {
    filteredList = [...filteredList].sort((a, b) => {
      const pA = a.discountPrice || a.price;
      const pB = b.discountPrice || b.price;
      return pB - pA;
    });
  } else if (sortOption === 'popular') {
    filteredList = [...filteredList].sort((a, b) => b.rating - a.rating);
  }

  // Convert number to Bangla digits
  const toBanglaNum = (num: number | string) => {
    const banglaDigits: { [key: string]: string } = {
      '0': '০', '1': '১', '2': '২', '3': '৩', '4': '৪',
      '5': '৫', '6': '৬', '7': '৭', '8': '৮', '9': '৯'
    };
    return num.toString().split('').map(digit => banglaDigits[digit] || digit).join('');
  };

  return (
    <div id="shoppage-root" className="bg-black text-white py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center mb-10">
          <span className="bg-yellow-500/10 text-yellow-500 text-[10px] font-black px-3 py-1 rounded-full border border-yellow-500/20 uppercase tracking-widest">
            এক্সক্লুসিভ অনলাইন ক্যাটালগ
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-500 mt-2">
            লাক্সারি ফ্যাশন কালেকশন
          </h2>
          <p className="text-xs text-gray-500 mt-1 leading-relaxed">
            দুবাই, কাতার ও পাকিস্তানি আমদানিকৃত সেরা ও প্রিমিয়াম ডিজাইনার আবায়া ও ড্রেস কালেকশন
          </p>
          <div className="h-0.5 w-12 bg-yellow-500 mx-auto mt-4" />
        </div>

        {/* Search, Filter Tag, and Sort controls */}
        <div className="bg-zinc-950/60 border border-zinc-900 rounded-3xl p-6 mb-10 space-y-5">
          
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search Input */}
            <div className="relative w-full md:flex-1 text-xs">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="পছন্দের প্রোডাক্ট খুঁজুন (যেমন: আবায়া, সিল্ক, থ্রি-পিস)..."
                className="w-full bg-black border border-zinc-850 focus:outline-none focus:border-yellow-500/50 rounded-2xl py-3.5 pl-11 pr-4 text-white placeholder:text-gray-600 font-medium"
              />
            </div>

            {/* Sort Dropdown */}
            <div className="relative w-full md:w-60 text-xs">
              <ArrowUpDown className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-yellow-500" />
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as any)}
                className="w-full bg-black border border-zinc-850 focus:outline-none focus:border-yellow-500/50 rounded-2xl py-3.5 pl-11 pr-4 text-white cursor-pointer font-bold appearance-none"
              >
                <option value="default">সাধারণ সর্টিং</option>
                <option value="priceLowHigh">মূল্য: কম থেকে বেশি</option>
                <option value="priceHighLow">মূল্য: বেশি থেকে কম</option>
                <option value="popular">জনপ্রিয়তা অনুযায়ী</option>
              </select>
            </div>
          </div>

          {/* Category Badges row */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-zinc-900">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`text-[11px] font-bold py-2 px-4 rounded-xl transition-all cursor-pointer ${
                  selectedCategory === cat.key
                    ? 'bg-gradient-to-r from-yellow-600 to-yellow-500 text-black shadow-lg shadow-yellow-500/5'
                    : 'bg-black text-gray-400 hover:text-white border border-zinc-900 hover:border-zinc-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Extra Tag Filters (New, Best, Trending, Exclusive) */}
          <div className="flex flex-wrap gap-4 items-center text-xs text-gray-500 pt-2">
            <span className="flex items-center gap-1.5 font-bold">
              <SlidersHorizontal className="h-4 w-4 text-yellow-500" />
              ফিল্টার ট্যাগ:
            </span>
            <div className="flex flex-wrap gap-2">
              {[
                { key: 'all', label: 'সকল কন্টেন্ট' },
                { key: 'new', label: 'নতুন কালেকশন' },
                { key: 'best', label: 'সেরা বিক্রেতা (Best)' },
                { key: 'trending', label: 'ট্রেন্ডিং ডিজাইন্স' },
                { key: 'exclusive', label: 'এক্সক্লুসিভ লিমিটেড' }
              ].map((tag) => (
                <button
                  key={tag.key}
                  onClick={() => setFilterTag(tag.key as any)}
                  className={`py-1 px-3 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                    filterTag === tag.key
                      ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/30'
                      : 'bg-transparent text-gray-500 hover:text-gray-300'
                  }`}
                >
                  {tag.label}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Live Result Metrics */}
        <p className="text-xs text-gray-500 mb-6 flex items-center justify-between">
          <span>মোট <span className="text-yellow-500 font-bold font-mono">{toBanglaNum(filteredList.length)}</span> টি অনন্য পণ্য পাওয়া গেছে</span>
          {searchTerm && <button onClick={() => { setSearchTerm(''); if (onClearSearch) onClearSearch(); }} className="text-red-500 font-bold hover:underline cursor-pointer">সার্চ মুছুন</button>}
        </p>

        {/* Catalog Grid */}
        {filteredList.length === 0 ? (
          <div className="py-24 text-center">
            <p className="text-sm text-gray-500">দুঃখিত, আপনার ফিল্টার বা অনুসন্ধানের সাথে মিল রেখে কোনো পণ্য পাওয়া যায়নি!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredList.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onNavigate={onNavigate}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
