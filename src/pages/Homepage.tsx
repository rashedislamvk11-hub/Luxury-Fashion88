import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { 
  ChevronLeft, ChevronRight, Sparkles, Flame, Clock, 
  HelpCircle, ChevronDown, BookOpen, Smartphone, ShieldAlert,
  MapPin, Star
} from 'lucide-react';

interface HomepageProps {
  onNavigate: (view: 'home' | 'shop' | 'cart' | 'wishlist' | 'account' | 'admin' | 'checkout' | 'privacy' | 'terms') => void;
  onSelectProduct: (productId: string) => void;
  onSearch?: (query: string) => void;
}

export const Homepage: React.FC<HomepageProps> = ({ onNavigate, onSelectProduct, onSearch }) => {
  const { products, banners, website } = useApp();
  
  // Slider State
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderImages = banners.sliders || [banners.heroImage];
  
  // Tab State
  const [activeTab, setActiveTab] = useState<'new' | 'best' | 'trending' | 'exclusive'>('new');
  
  // Size Guide Modal State
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  
  // FAQ Active Index
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 42, seconds: 19 });

  // Dynamic Website Reviews and Ratings state
  const [reviews, setReviews] = useState([
    { name: 'কামরুন নাহার রিয়া', comment: 'লাক্সারি ফ্যাশন থেকে একটি পাকিস্তানি লন ড্রেস নিয়েছি। ড্রেসটির কাজ এবং মেটেরিয়াল অসাধারণ। সেলাই ফিনিশিং অনেক চমৎকার ছিল। ধন্যবাদ Luxury Fashion!', rating: 5, date: '১০ জুলাই, ২০২৬' },
    { name: 'তাসমিয়া আহমেদ', comment: 'আবায়া সেটটা অনেক মার্জিত এবং রাজকীয়। হাইট এবং ফিটিং একদম সাইজ চার্ট অনুযায়ী পারফেক্ট হয়েছে। ওনাদের কাস্টমার কেয়ার সাপোর্ট অনেক বিনয়ী ছিল।', rating: 5, date: '০৫ জুলাই, ২০২৬' },
    { name: 'সাদিয়া আফরোজ', comment: 'ডেলিভারি নিয়ে প্রথমে একটু চিন্তিত ছিলাম কিন্তু মাত্র ২৪ ঘন্টার মধ্যে ঢাকায় ক্যাশ অন ডেলিভারি পেয়েছি। প্রোডাক্ট প্যাক খুবই সুন্দর এবং নিখুঁত ছিল।', rating: 5, date: '৩০ জুন, ২০২৬' },
    { name: 'মুমতাহিনা রহমান', comment: 'দুবাই চেরি ফেব্রিকের আবায়াটি জাস্ট ওয়াও! কাপড়ের কোয়ালিটি এবং স্ট্রিচিং খুবই উন্নতমানের। কালারটাও একদম ছবির মতো এসেছে।', rating: 5, date: '২৪ জুন, ২০২৬' }
  ]);

  // Review form states
  const [showAddReview, setShowAddReview] = useState(false);
  const [reviewName, setReviewName] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [mapType, setMapType] = useState<'roadmap' | 'satellite'>('roadmap');

  // Auto scroll slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % sliderImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [sliderImages.length]);

  // Flash sale countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 24, minutes: 0, seconds: 0 }; // Reset
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % sliderImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + sliderImages.length) % sliderImages.length);
  };

  const toggleFaq = (index: number) => {
    setActiveFaq(prev => prev === index ? null : index);
  };

  // Filter products based on state
  const filteredProducts = products.filter(p => {
    if (activeTab === 'new') return p.isNewArrival;
    if (activeTab === 'best') return p.isBestSeller;
    if (activeTab === 'trending') return p.isTrending;
    return p.isExclusive;
  }).slice(0, 4);

  const bestSellers = products.filter(p => p.isBestSeller).slice(0, 4);
  const flashSaleProducts = products.slice(0, 3); // Dynamic showcase
  const popularProducts = products.filter(p => p.isBestSeller || p.isTrending).slice(0, 4).length > 0
    ? products.filter(p => p.isBestSeller || p.isTrending).slice(0, 4)
    : products.slice(0, 4);

  // Convert numbers to Bangla
  const toBanglaNum = (num: number | string) => {
    const banglaDigits: { [key: string]: string } = {
      '0': '০', '1': '১', '2': '২', '3': '৩', '4': '৪',
      '5': '৫', '6': '৬', '7': '৭', '8': '৮', '9': '৯'
    };
    return num.toString().split('').map(digit => banglaDigits[digit] || digit).join('');
  };

  const padZero = (n: number) => {
    return n < 10 ? '0' + n : n.toString();
  };

  const faqs = [
    {
      q: 'আপনাদের ড্রেসগুলোর ফেব্রিক কোয়ালিটি কেমন?',
      a: 'আমরা মূলত দুবাই এবং পাকিস্তান থেকে আমদানিকৃত প্রিমিয়াম গ্রেডের চেরি, জর্জেট, সিল্ক এবং ১০০% লন সুতি কাপড় ব্যবহার করি। প্রতিটি কাপড় অত্যন্ত আরামদায়ক, প্রিমিয়াম ফিনিশিং সম্পন্ন এবং দীর্ঘস্থায়ী শাইন প্রদান করে।'
    },
    {
      q: 'ঢাকার বাইরে ক্যাশ অন ডেলিভারি পাওয়া যাবে কি?',
      a: 'হ্যাঁ, সারা বাংলাদেশে আমরা ক্যাশ অন ডেলিভারি (COD) সুবিধা প্রদান করছি। তবে ঢাকার বাইরের অর্ডারের ক্ষেত্রে কাস্টমারকে নিরাপত্তা স্বার্থে শুধুমাত্র ডেলিভারি চার্জ ১৫০৳ অগ্রিম বিকাশ বা নগদের মাধ্যমে পেমেন্ট করতে হতে পারে।'
    },
    {
      q: 'অর্ডার করার পর কতদিনের মধ্যে ডেলিভারি পাবো?',
      a: 'ঢাকার মধ্যে সাধারণত অর্ডার কনফার্মেশনের ২৪ থেকে ৪৮ ঘন্টার মধ্যে ডেলিভারি দেওয়া হয়। ঢাকার বাইরে সর্বোচ্চ ৩ থেকে ৫ কার্যদিবসের মধ্যে অত্যন্ত দ্রুততার সাথে ডেলিভারি পৌঁছে দেওয়া হয়।'
    },
    {
      q: 'সাইজ সিলেক্ট করতে কোনো সমস্যা হলে কী করবো?',
      a: 'আমাদের প্রতিটি প্রোডাক্টের সাথে একটি স্ট্যান্ডার্ড সাইজ চার্ট সংযুক্ত আছে। এছাড়া যেকোনো সাইজ সংক্রান্ত কনফিউশনের জন্য নিচে থাকা "সাইজ গাইড" চেক করতে পারেন অথবা সরাসরি আমাদের লাইভ চ্যাট বা হোয়াটসঅ্যাপ বাটনে ক্লিক করে সাহায্য নিতে পারেন।'
    },
    {
      q: 'প্রোডাক্ট পছন্দ না হলে কি এক্সচেঞ্জ বা রিটার্ন পলিসি আছে?',
      a: 'হ্যাঁ, ডেলিভারি ম্যানের সামনে প্রোডাক্ট চেক করে রিসিভ করবেন। যদি সাইজ বা অন্য কোনো সমস্যা থাকে, ডেলিভারি ম্যান থাকাকালীন আমাদের কল করুন। আমরা ৩ কার্যদিবসের মধ্যে এক্সচেঞ্জ করে দেব। তবে ব্যবহারের পর কোনো রিটার্ন বা এক্সচেঞ্জ গ্রহণযোগ্য নয়।'
    }
  ];

  return (
    <div id="homepage-root" className="bg-black text-white font-sans overflow-hidden">
      
      {/* 1. Full Screen Hero Slider */}
      <section className="relative w-full aspect-[1920/800] min-h-[260px] sm:min-h-[380px] md:min-h-[460px] max-h-[800px] bg-zinc-950 flex items-center justify-center overflow-hidden">
        {sliderImages.map((img, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={img}
              alt={`Slider ${idx}`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[center_22%]"
            />
            {/* Elegant dark gold overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
          </div>
        ))}

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <span className="inline-flex items-center gap-1 bg-yellow-500/10 text-yellow-400 text-[10px] sm:text-xs px-2.5 py-0.5 sm:py-1 rounded-full border border-yellow-500/20 mb-2 sm:mb-4 tracking-widest uppercase animate-pulse">
            <Sparkles className="h-3 sm:h-3.5 w-3 sm:w-3.5" />
            বিলাসবহুল ডিজাইনার কালেকশন
          </span>
          <h2 className="font-serif text-xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-yellow-100 via-yellow-400 to-yellow-600 mb-3 sm:mb-4 drop-shadow-xl">
            {banners.heroTitle || 'আভিজাত্য ও আস্থার প্রতীক'}
          </h2>
          <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto mb-4 sm:mb-6 font-light leading-relaxed">
            {banners.heroSubtitle || 'Luxury Fashion এক্সক্লুসিভ উইমেনস ফ্যাশন কালেকশন'}
          </p>
          <div className="flex flex-row gap-3 justify-center items-center">
            <button
              onClick={() => onNavigate('shop')}
              className="bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-400 text-black text-[10px] sm:text-xs font-extrabold uppercase tracking-widest px-5 sm:px-8 py-2.5 sm:py-3.5 rounded-xl hover:from-yellow-500 hover:to-yellow-300 transition-all duration-300 shadow-2xl hover:scale-105 cursor-pointer"
            >
              {banners.heroButtonText || 'কালেকশন দেখুন'}
            </button>
            <button
              onClick={() => setIsSizeGuideOpen(true)}
              className="bg-zinc-900/80 hover:bg-zinc-800 border border-yellow-500/30 text-yellow-400 text-[10px] sm:text-xs font-bold px-5 sm:px-8 py-2.5 sm:py-3.5 rounded-xl transition-all hover:border-yellow-400 cursor-pointer"
            >
              সাইজ গাইড
            </button>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-yellow-500 hover:text-black text-white p-2.5 rounded-full border border-yellow-500/10 transition-all z-20 cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-yellow-500 hover:text-black text-white p-2.5 rounded-full border border-yellow-500/10 transition-all z-20 cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Slider Dots */}
        <div className="absolute bottom-6 flex justify-center gap-2 z-20">
          {sliderImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentSlide ? 'w-6 bg-yellow-500' : 'w-2 bg-gray-500'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. Shop by Category */}
      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6">
          <h3 className="font-serif text-lg sm:text-xl font-bold text-yellow-400">ক্যাটাগরি অনুযায়ী শপিং</h3>
          <div className="h-0.5 w-12 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mt-2" />
        </div>
        <div className="flex overflow-x-auto no-scrollbar gap-5 sm:gap-8 max-w-5xl mx-auto justify-start sm:justify-center whitespace-nowrap px-4 pb-2 scroll-smooth">
          {[
            { name: 'প্রিমিয়াম আবায়া', img: 'https://images.unsplash.com/photo-1609357518652-6cf0416f0cbe?auto=format&fit=crop&q=80&w=300' },
            { name: 'থ্রি-পিস', img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=300' },
            { name: 'পাকিস্তানি ড্রেস', img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=300' },
            { name: 'লাক্সারি গাউন', img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=300' },
            { name: 'পার্টি ওয়্যার', img: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=300' },
            { name: 'হিজাব কালেকশন', img: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=300' }
          ].map((cat, idx) => (
            <div
              key={idx}
              onClick={() => { 
                if (onSearch) onSearch(cat.name);
                onNavigate('shop'); 
              }}
              className="group flex flex-col items-center cursor-pointer transition-transform duration-300 hover:scale-105 shrink-0"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border border-zinc-850 group-hover:border-yellow-500 transition-all shadow-md relative">
                <img
                  src={cat.img}
                  alt={cat.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
              </div>
              <span className="text-[9px] sm:text-[10px] font-bold text-gray-400 group-hover:text-yellow-400 mt-1.5 text-center transition-colors">
                {cat.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Dynamic Tabs: Featured / New / Best Seller */}
      <section className="py-12 bg-zinc-950/60 border-y border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-4 border-b border-zinc-900">
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-gray-100">এক্সক্লুসিভ কালেকশন</h3>
              <p className="text-xs text-gray-500 mt-1">আমাদের সেরা ডিজাইনগুলোর চমৎকার সমাহার</p>
            </div>
            
            {/* Tabs */}
            <div className="flex flex-wrap gap-2">
              {[
                { key: 'new', label: 'নতুন আগমন' },
                { key: 'best', label: 'সর্বাধিক বিক্রিত' },
                { key: 'trending', label: 'জনপ্রিয় পণ্য' },
                { key: 'exclusive', label: 'এক্সক্লুসিভ' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={`text-xs py-2 px-4 rounded-lg font-semibold transition-all cursor-pointer ${
                    activeTab === tab.key
                      ? 'bg-gradient-to-r from-yellow-600 to-yellow-500 text-black shadow-md shadow-yellow-500/10 scale-102'
                      : 'bg-zinc-900 text-gray-400 hover:text-white hover:bg-zinc-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onNavigate={onNavigate}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Flash Sale Count Down section */}
      <section className="pt-8 pb-3 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-neutral-900 to-zinc-950 border border-yellow-500/20 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden text-center">
          
          {/* Gold Decorative Circles */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl -z-10" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl -z-10" />

          <div className="max-w-2xl mx-auto flex flex-col items-center">
            
            <span className="inline-flex items-center gap-1.5 bg-red-600/10 text-red-500 text-xs font-bold px-3 py-1 rounded-full border border-red-500/20 mb-4 uppercase animate-pulse">
              <Flame className="h-4 w-4 shrink-0" />
              ফ্ল্যাশ সেল অফার!
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2 leading-tight">
              সীমাবদ্ধ সময়ের বিশেষ ছাড়
            </h3>
            <p className="text-xs sm:text-sm text-gray-400 mb-6 font-light max-w-lg">
              আমাদের হিজাব ও পাকিস্তানি ডিজাইনার কালেকশনে আজই অর্ডার করলেই পাচ্ছেন ফ্ল্যাট ২০% পর্যন্ত মেগা ডিসকাউন্ট! স্টক ফুরানোর আগেই অর্ডার কনফার্ম করুন।
            </p>

            {/* Countdown Grid */}
            <div className="flex justify-center items-center gap-3.5 mb-8">
              <div className="flex flex-col items-center">
                <div className="bg-zinc-900 border border-yellow-500/30 text-yellow-400 font-bold text-xl sm:text-2xl p-3 rounded-xl min-w-[56px] shadow-lg text-center font-mono">
                  {toBanglaNum(padZero(timeLeft.hours))}
                </div>
                <span className="text-[10px] text-gray-500 mt-1">ঘন্টা</span>
              </div>
              <span className="text-yellow-500 font-bold text-lg -mt-4">:</span>
              <div className="flex flex-col items-center">
                <div className="bg-zinc-900 border border-yellow-500/30 text-yellow-400 font-bold text-xl sm:text-2xl p-3 rounded-xl min-w-[56px] shadow-lg text-center font-mono">
                  {toBanglaNum(padZero(timeLeft.minutes))}
                </div>
                <span className="text-[10px] text-gray-500 mt-1">মিনিট</span>
              </div>
              <span className="text-yellow-500 font-bold text-lg -mt-4">:</span>
              <div className="flex flex-col items-center">
                <div className="bg-zinc-900 border border-yellow-500/30 text-yellow-400 font-bold text-xl sm:text-2xl p-3 rounded-xl min-w-[56px] shadow-lg text-center font-mono text-red-500">
                  {toBanglaNum(padZero(timeLeft.seconds))}
                </div>
                <span className="text-[10px] text-gray-500 mt-1">সেকেন্ড</span>
              </div>
            </div>

            <button
              onClick={() => onNavigate('shop')}
              className="bg-red-600 hover:bg-red-500 text-white text-xs font-bold uppercase tracking-widest px-8 py-3.5 rounded-xl transition-all shadow-lg hover:shadow-red-600/20 cursor-pointer inline-flex items-center gap-2"
            >
              <Clock className="h-4 w-4" />
              ফ্ল্যাশ সেল প্রোডাক্টস
            </button>

          </div>
        </div>
      </section>

      {/* 5. Popular Collection Section */}
      <section className="pt-4 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-zinc-900">
        <div className="text-center mb-10">
          <span className="bg-yellow-500/10 text-yellow-400 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-yellow-500/20 mb-2 inline-block">
            বেস্ট সেলিং কালেকশন
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-yellow-400">জনপ্রিয় কালেকশন</h3>
          <p className="text-xs text-gray-400 mt-2">আমাদের গ্রাহকদের সবচেয়ে পছন্দের এবং ট্রেন্ডিং পোশাকের বিশেষ কালেকশন</p>
          <div className="h-0.5 w-16 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {popularProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onNavigate={onNavigate}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => onNavigate('shop')}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black text-xs font-bold uppercase tracking-wider py-3.5 px-8 rounded-xl shadow-lg transition-all hover:scale-[1.02] cursor-pointer"
          >
            সব কালেকশন দেখুন
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* 6. Website Ratings & Customer Reviews Board */}
      <section id="ratings-reviews-board" className="py-16 bg-gradient-to-b from-zinc-950 to-black border-y border-yellow-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="bg-yellow-500/10 text-yellow-400 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-yellow-500/20 mb-2 inline-block">
              কাস্টমার ফিডব্যাক
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-yellow-400">গ্রাহক সন্তুষ্টি ও রেটিং স্কোর</h3>
            <p className="text-xs text-gray-400 mt-2">আমাদের মূল্যবান গ্রাহকদের ভেরিফাইড রিভিউ এবং রেটিং স্কোর</p>
            <div className="h-0.5 w-16 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Rating Summary & Score Breakdown */}
            <div className="lg:col-span-5 bg-zinc-900/40 border border-zinc-800 rounded-3xl p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-6 border-b border-zinc-800/60">
                <div className="text-center sm:text-left">
                  <h4 className="text-4xl sm:text-5xl font-black text-yellow-400 font-mono tracking-tight mb-1">৪.৯</h4>
                  <div className="flex justify-center sm:justify-start text-yellow-500 mb-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs text-gray-400">১,৪৫২টি ভেরিফাইড ক্রেতার রেটিং</p>
                </div>
                
                <div className="w-full sm:w-auto flex-1 max-w-[240px] space-y-2 text-xs">
                  {[
                    { stars: '৫ স্টার', pct: '৯৬%', val: 96 },
                    { stars: '৪ স্টার', pct: '৩%', val: 3 },
                    { stars: '৩ স্টার', pct: '১%', val: 1 },
                    { stars: '২ স্টার', pct: '০%', val: 0 },
                    { stars: '১ স্টার', pct: '০%', val: 0 },
                  ].map((row, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="text-gray-400 min-w-[42px] text-right font-medium">{row.stars}</span>
                      <div className="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-yellow-600 to-yellow-400 rounded-full"
                          style={{ width: `${row.val}%` }}
                        />
                      </div>
                      <span className="text-gray-400 min-w-[28px] font-mono">{row.pct}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Write review button & collapsible form */}
              <div className="pt-6">
                {!showAddReview ? (
                  <button
                    onClick={() => {
                      setShowAddReview(true);
                      setReviewSuccess(false);
                    }}
                    className="w-full bg-gradient-to-r from-yellow-600 to-yellow-400 text-black text-xs font-bold py-3 rounded-xl hover:from-yellow-500 hover:to-yellow-300 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:scale-[1.02]"
                  >
                    <Star className="h-4 w-4 fill-current" />
                    আপনার রিভিউ লিখুন
                  </button>
                ) : (
                  <div className="space-y-4 animate-fade-in bg-zinc-900/60 p-4 rounded-2xl border border-yellow-500/10">
                    <h5 className="text-xs font-bold text-yellow-400 flex items-center justify-between">
                      <span>রিভিউ ফরম</span>
                      <button 
                        onClick={() => setShowAddReview(false)} 
                        className="text-gray-400 hover:text-white text-[10px]"
                      >
                        বন্ধ করুন ✕
                      </button>
                    </h5>

                    {reviewSuccess ? (
                      <div className="text-center py-4 bg-green-500/10 border border-green-500/20 rounded-xl">
                        <p className="text-green-400 text-xs font-bold mb-1">🎉 ধন্যবাদ! আপনার রিভিউটি সফলভাবে প্রকাশ হয়েছে।</p>
                        <p className="text-[10px] text-gray-400">আমাদের সাথে থাকার জন্য আপনাকে আন্তরিক ধন্যবাদ।</p>
                      </div>
                    ) : (
                      <div className="space-y-3 text-xs">
                        <div>
                          <label className="block text-[11px] text-gray-400 mb-1">আপনার নাম</label>
                          <input
                            type="text"
                            value={reviewName}
                            onChange={(e) => setReviewName(e.target.value)}
                            placeholder="যেমন: তানজিলা রহমান"
                            className="w-full bg-black/50 border border-zinc-800 rounded-lg p-2 text-white focus:outline-none focus:border-yellow-500"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] text-gray-400 mb-1">রেটিং সিলেক্ট করুন</label>
                          <div className="flex gap-1.5 text-yellow-500">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => setReviewRating(star)}
                                className="hover:scale-115 transition-transform"
                              >
                                <Star 
                                  className={`h-5 w-5 ${star <= reviewRating ? 'fill-current text-yellow-500' : 'text-zinc-600'}`} 
                                />
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] text-gray-400 mb-1">আপনার মূল্যবান মন্তব্য</label>
                          <textarea
                            value={reviewComment}
                            onChange={(e) => setReviewComment(e.target.value)}
                            placeholder="এখানে লিখুন..."
                            rows={3}
                            className="w-full bg-black/50 border border-zinc-800 rounded-lg p-2 text-white focus:outline-none focus:border-yellow-500 resize-none"
                          />
                        </div>

                        <button
                          onClick={() => {
                            if (!reviewName || !reviewComment) {
                              alert('দয়া করে আপনার নাম এবং মন্তব্য লিখুন।');
                              return;
                            }
                            const newRev = {
                              name: reviewName,
                              comment: reviewComment,
                              rating: reviewRating,
                              date: 'আজই'
                            };
                            setReviews([newRev, ...reviews]);
                            setReviewSuccess(true);
                            setReviewName('');
                            setReviewComment('');
                            setReviewRating(5);
                            setTimeout(() => {
                              setShowAddReview(false);
                            }, 2500);
                          }}
                          className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-2 rounded-lg transition-colors cursor-pointer"
                        >
                          রিভিউ সাবমিট করুন
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Live Testimonials Stream */}
            <div className="lg:col-span-7 space-y-4 max-h-[460px] overflow-y-auto no-scrollbar pr-1">
              {reviews.map((rev, idx) => (
                <div 
                  key={idx}
                  className="bg-zinc-900/30 border border-zinc-800/80 p-5 rounded-2xl flex flex-col justify-between hover:border-yellow-500/10 transition-all shadow-md group relative"
                >
                  {rev.date === 'আজই' && (
                    <span className="absolute top-4 right-4 bg-green-500/10 border border-green-500/30 text-green-400 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full animate-pulse">
                      সদ্য যুক্ত
                    </span>
                  )}
                  <div>
                    <div className="flex text-yellow-500 mb-2">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                      {Array.from({ length: 5 - rev.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 text-zinc-700" />
                      ))}
                    </div>
                    <p className="text-xs text-gray-300 italic leading-relaxed mb-3">
                      "{rev.comment}"
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-zinc-850 pt-3 mt-1">
                    <span className="text-xs font-bold text-yellow-500">{rev.name}</span>
                    <span className="text-[10px] text-gray-500">{rev.date}</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 7. Size Guide / Modal (Requested trigger) */}
      {isSizeGuideOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-55 animate-fade-in">
          <div className="bg-zinc-900 border border-yellow-500/30 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl relative animate-scale-up">
            <div className="bg-gradient-to-r from-zinc-950 to-neutral-900 p-4 border-b border-yellow-500/20 flex justify-between items-center">
              <h4 className="text-yellow-400 font-serif font-bold text-sm sm:text-base flex items-center gap-1.5">
                <BookOpen className="h-5 w-5 shrink-0" />
                লাক্সারি ফ্যাশন সাইজ গাইড (আবায়া ও ড্রেস)
              </h4>
              <button 
                onClick={() => setIsSizeGuideOpen(false)}
                className="text-gray-400 hover:text-white font-black text-sm cursor-pointer p-1"
              >
                ✕
              </button>
            </div>
            
            <div className="p-6 text-xs text-gray-300 space-y-4">
              <p className="text-[11px] text-gray-400 leading-relaxed">
                আপনার সঠিক ফিটিং এবং নিখুঁত সৌন্দর্যের জন্য অর্ডারের আগে নিচের সাইজ চার্টটি ভালোভাবে ফলো করুন। আবায়াগুলো সাধারণত উচ্চতার উপর ভিত্তি করে মেজার করা হয়।
              </p>

              <table className="w-full text-left border-collapse border border-zinc-800">
                <thead>
                  <tr className="bg-zinc-950 text-yellow-500">
                    <th className="p-2.5 border border-zinc-800">আবায়া সাইজ</th>
                    <th className="p-2.5 border border-zinc-800">আপনার উচ্চতা (ফুট)</th>
                    <th className="p-2.5 border border-zinc-800">লং (ইঞ্চি)</th>
                    <th className="p-2.5 border border-zinc-800">বডি চেস্ট (ইঞ্চি)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-zinc-850">
                    <td className="p-2.5 border border-zinc-800 font-bold text-white">৫২</td>
                    <td className="p-2.5 border border-zinc-800">৫ ফুট ০ ইঞ্চি - ৫ ফুট ২ ইঞ্চি</td>
                    <td className="p-2.5 border border-zinc-800">৫২ ইঞ্চি</td>
                    <td className="p-2.5 border border-zinc-800">৩৬ - ৪২ (অ্যাডজাস্টেবল)</td>
                  </tr>
                  <tr className="hover:bg-zinc-850">
                    <td className="p-2.5 border border-zinc-800 font-bold text-white">৫৪</td>
                    <td className="p-2.5 border border-zinc-800">৫ ফুট ২ ইঞ্চি - ৫ ফুট ৪ ইঞ্চি</td>
                    <td className="p-2.5 border border-zinc-800">৫৪ ইঞ্চি</td>
                    <td className="p-2.5 border border-zinc-800">৩৮ - ৪৪ (অ্যাডজাস্টেবল)</td>
                  </tr>
                  <tr className="hover:bg-zinc-850">
                    <td className="p-2.5 border border-zinc-800 font-bold text-white">৫৬</td>
                    <td className="p-2.5 border border-zinc-800">৫ ফুট ৪ ইঞ্চি - ৫ ফুট ৬ ইঞ্চি</td>
                    <td className="p-2.5 border border-zinc-800">৫৬ ইঞ্চি</td>
                    <td className="p-2.5 border border-zinc-800">৪০ - ৪৬ (অ্যাডজাস্টেবল)</td>
                  </tr>
                </tbody>
              </table>

              <div className="bg-yellow-500/5 p-3 rounded-lg border border-yellow-500/15">
                <p className="text-yellow-500 font-bold mb-1 flex items-center gap-1">
                  <Smartphone className="h-4 w-4" />
                  কাস্টম সাইজ দরকার?
                </p>
                <p className="text-[10px] text-gray-400">
                  যদি আপনার বডি সাইজ ও হাইট অনুযায়ী কাস্টম অর্ডারের প্রয়োজন পড়ে, তবে অর্ডার কনফার্মেশনের সময় "বিশেষ নির্দেশনা" বক্সে আপনার সঠিক বডি ও ঝুল সাইজ লিখে সাবমিট করুন।
                </p>
              </div>
            </div>

            <div className="bg-zinc-950 p-3.5 border-t border-yellow-500/10 flex justify-end">
              <button
                onClick={() => setIsSizeGuideOpen(false)}
                className="bg-yellow-500 hover:bg-yellow-400 text-black text-xs font-bold py-1.5 px-5 rounded-lg cursor-pointer"
              >
                ঠিক আছে
              </button>
            </div>
          </div>
        </div>
      )}



      {/* 9. Interactive FAQ accordion in Bangla */}
      <section className="py-16 max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-gray-100">সাধারণ জিজ্ঞাসা (FAQ)</h3>
          <div className="h-0.5 w-16 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mt-3" />
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isExpanded = activeFaq === idx;
            return (
              <div 
                key={idx}
                className="bg-zinc-900/60 border border-zinc-800 rounded-xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between p-4 text-left font-semibold text-xs sm:text-sm text-gray-200 hover:text-yellow-400 transition-colors gap-3 cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="h-4.5 w-4.5 text-yellow-500 shrink-0" />
                    {faq.q}
                  </span>
                  <ChevronDown className={`h-4 w-4 shrink-0 transition-transform duration-300 ${isExpanded ? 'rotate-180 text-yellow-500' : ''}`} />
                </button>
                {isExpanded && (
                  <div className="px-4 pb-4 text-xs text-gray-400 leading-relaxed border-t border-zinc-850 pt-3 animate-fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 10. Contact Section & Map */}
      <section className="py-16 bg-zinc-950/80 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Contact details */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-yellow-400 mb-3">আমাদের শোরুম ও আউটলেট</h3>
                <p className="text-xs text-gray-400 mb-6 leading-relaxed">
                  আমাদের প্রিমিয়াম কালেকশনগুলো সরাসরি দেখতে এবং পরখ করে নিতে যেকোনো দিন আমাদের আউটলেটে সশরীরে চলে আসতে পারেন। আপনাকে স্বাগত জানাতে আমরা সদা প্রস্তুত।
                </p>

                <div className="space-y-4">
                  <div className="flex gap-3 bg-zinc-900/50 p-3.5 rounded-xl border border-zinc-800">
                    <MapPin className="h-5 w-5 text-yellow-500 shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <p className="font-bold text-white mb-0.5">প্রধান আউটলেট ঠিকানা:</p>
                      <p className="text-gray-300 leading-relaxed">১ম তলা, হাউজ-১২, রোড-০৪, ব্লক-ডি, বনানী, ঢাকা-১২১৩, বাংলাদেশ।</p>
                    </div>
                  </div>
                  <div className="flex gap-3 bg-zinc-900/50 p-3.5 rounded-xl border border-zinc-800">
                    <HelpCircle className="h-5 w-5 text-yellow-500 shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <p className="font-bold text-white mb-0.5">আউটলেট সময়সূচী:</p>
                      <p className="text-gray-300 leading-relaxed">শুক্রবার বাদে প্রতিদিন সকাল ১০:০০টা থেকে রাত ০৯:০০টা পর্যন্ত খোলা থাকে।</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notice */}
              <div className="bg-yellow-500/5 p-4 rounded-xl border border-yellow-500/10 text-[11px] text-gray-400 mt-6 lg:mt-0 flex items-start gap-2">
                <ShieldAlert className="h-4.5 w-4.5 text-yellow-400 shrink-0 mt-0.5" />
                <p>
                  বিশেষ কোনো ছুটির দিন বা উৎসবের সময় আউটলেট খোলা বা বন্ধের বিষয়ে জানতে অনুগ্রহ করে হেল্পলাইন নম্বরে ({website.contactPhone}) কল করে শোরুমে আসার জন্য অনুরোধ করা যাচ্ছে।
                </p>
              </div>
            </div>

            {/* Map Container */}
            <div className="lg:col-span-7 h-[380px] lg:h-auto min-h-[350px] bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 relative shadow-2xl flex flex-col">
              {/* Map Floating Control Header */}
              <div className="absolute top-3 left-3 right-3 z-10 flex flex-wrap gap-2 items-center justify-between bg-black/85 backdrop-blur-md px-3 py-2 rounded-xl border border-zinc-800/80 shadow-lg">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span className="text-[11px] font-bold text-gray-200">লাইভ আউটলেট জিপিএস ট্র্যাকিং</span>
                </div>
                
                {/* View switcher buttons */}
                <div className="flex gap-1 text-[10px] font-bold">
                  <button 
                    onClick={() => setMapType('roadmap')}
                    className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${mapType === 'roadmap' ? 'bg-yellow-500 text-black shadow-md font-extrabold' : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700'}`}
                  >
                    মানচিত্র
                  </button>
                  <button 
                    onClick={() => setMapType('satellite')}
                    className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${mapType === 'satellite' ? 'bg-yellow-500 text-black shadow-md font-extrabold' : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700'}`}
                  >
                    স্যাটেলাইট
                  </button>
                </div>
              </div>

              {/* Live Iframe Embed representing Dhaka, Banani Road 4 */}
              <div className="flex-1 w-full h-full min-h-[250px] relative">
                <iframe
                  src={mapType === 'satellite' 
                    ? `https://maps.google.com/maps?q=House%2012,%20Road%204,%20Block%20D,%20Banani,%20Dhaka&t=k&z=17&ie=UTF8&iwloc=&output=embed`
                    : `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.8123282928574!2d90.4045543!3d23.7895244!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c70b776269b9%3A0x2a3e0b0eb10f01a3!2sHouse%2012%2C%20Road%204%2C%20Block%20D%2C%20Banani%2C%20Dhaka%201213!5e0!3m2!1sen!2sbd!4v1700000000000!5m2!1sen!2sbd`
                  }
                  className="w-full h-full border-0 absolute inset-0 rounded-t-3xl transition-all duration-500"
                  title="Luxury Fashion Store Location Map"
                  loading="lazy"
                  allowFullScreen
                />
                
                {/* Visual custom elegant Pin marker floating exactly near the center to guide visually */}
                <div className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex flex-col items-center">
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-12 h-12 bg-red-500/20 rounded-full animate-ping border border-red-500/40" />
                    <div className="absolute w-6 h-6 bg-red-500/40 rounded-full animate-pulse border border-red-500/60" />
                    <div className="w-10 h-10 rounded-full bg-red-600 border-2 border-white flex items-center justify-center text-white shadow-xl relative z-10 animate-bounce">
                      <MapPin className="h-5 w-5 fill-current text-white" />
                    </div>
                  </div>
                  <div className="bg-black/95 text-yellow-400 text-[9px] sm:text-[10px] font-black px-2.5 py-1 rounded-md border border-yellow-500/30 mt-1.5 shadow-2xl whitespace-nowrap">
                    হাউজ-১২ (Luxury Fashion)
                  </div>
                </div>
              </div>

              {/* Bottom Quick Bar details */}
              <div className="bg-zinc-950 p-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-zinc-850 text-xs">
                <div className="flex items-center gap-2 text-gray-400 text-[11px]">
                  <MapPin className="h-3.5 w-3.5 text-yellow-500 shrink-0" />
                  <span>হাউজ-১২, রোড-০৪, ব্লক-ডি, বনানী, ঢাকা-১২১৩</span>
                </div>
                <a 
                  href="https://maps.google.com/maps?q=House+12,+Road+4,+Block+D,+Banani,+Dhaka" 
                  target="_blank" 
                  rel="noreferrer"
                  className="bg-yellow-500 hover:bg-yellow-400 text-black text-[10px] font-extrabold uppercase py-2 px-4 rounded-lg flex items-center gap-1.5 transition-all shadow-md hover:scale-[1.03] cursor-pointer shrink-0"
                >
                  <MapPin className="h-3 w-3" />
                  দিকনির্দেশনা পান
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Floating CTA details for desktop */}
      <div className="bg-zinc-900/90 backdrop-blur-md border-t border-yellow-500/20 text-white fixed bottom-0 left-0 right-0 py-3 px-4 z-40 hidden sm:flex justify-between items-center max-w-7xl mx-auto rounded-t-2xl shadow-2xl">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping shrink-0" />
          <p className="text-xs text-gray-300">
            বর্তমানে <span className="text-yellow-400 font-bold font-mono">১২+</span> জন কাস্টমার কেনাকাটা করছেন!
          </p>
        </div>
        <button
          onClick={() => onNavigate('shop')}
          className="bg-gradient-to-r from-yellow-600 to-yellow-400 hover:from-yellow-500 hover:to-yellow-300 text-black text-xs font-black px-6 py-2 rounded-lg cursor-pointer transition-all uppercase tracking-wider"
        >
          এখনি কিনুন
        </button>
      </div>

    </div>
  );
};
