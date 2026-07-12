import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Phone, Mail, Clock, ShieldCheck, RefreshCw, Truck } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: 'home' | 'shop' | 'cart' | 'wishlist' | 'account' | 'admin' | 'checkout' | 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { website, payment } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer id="footer-main" className="bg-neutral-950 border-t border-yellow-500/10 text-gray-400 font-sans pt-16 pb-8">
      
      {/* Trust Badges */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-zinc-900 text-center">
          <div className="flex flex-col items-center p-4 bg-zinc-900/50 backdrop-blur-sm border border-yellow-500/5 rounded-xl">
            <div className="p-3 bg-yellow-500/10 text-yellow-500 rounded-full mb-3">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h4 className="text-white font-semibold text-sm mb-1">১০০% প্রিমিয়াম কোয়ালিটি</h4>
            <p className="text-xs text-gray-400">আমাদের প্রতিটি প্রোডাক্ট অরিজিনাল দুবাই ও পাকিস্তানি মেটেরিয়ালে বোনা</p>
          </div>
          <div className="flex flex-col items-center p-4 bg-zinc-900/50 backdrop-blur-sm border border-yellow-500/5 rounded-xl">
            <div className="p-3 bg-yellow-500/10 text-yellow-500 rounded-full mb-3">
              <Truck className="h-6 w-6" />
            </div>
            <h4 className="text-white font-semibold text-sm mb-1">সারা বাংলাদেশে ফাস্ট ডেলিভারি</h4>
            <p className="text-xs text-gray-400">ঢাকার ভিতর ২৪-৪৮ ঘন্টা ও ঢাকার বাইরে সর্বোচ্চ ৩-৫ দিনে নিরাপদ ডেলিভারি</p>
          </div>
          <div className="flex flex-col items-center p-4 bg-zinc-900/50 backdrop-blur-sm border border-yellow-500/5 rounded-xl">
            <div className="p-3 bg-yellow-500/10 text-yellow-500 rounded-full mb-3">
              <RefreshCw className="h-6 w-6" />
            </div>
            <h4 className="text-white font-semibold text-sm mb-1">সহজ এক্সচেঞ্জ পলিসি</h4>
            <p className="text-xs text-gray-400">যেকোনো সাইজ বা কালার ইস্যুতে ৩ দিনের মধ্যে দ্রুত এক্সচেঞ্জের সুবিধা</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Info */}
          <div>
            <div className="mb-4">
              <h3 className="font-serif text-2xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-600">
                {website.websiteName}
              </h3>
              <p className="text-[10px] uppercase tracking-[0.25em] text-yellow-500 font-light">
                {website.logoSubtext}
              </p>
            </div>
            <p className="text-xs leading-relaxed text-gray-400 mb-6">
              আমরা নারীদের আভিজাত্য, শালীনতা ও আধুনিক ফ্যাশনের মেলবন্ধনে প্রিমিয়াম আবায়া, লাক্সারি গাউন ও পাকিস্তানি ড্রেস সরবরাহ করি। আপনার আস্থাই আমাদের প্রেরণা।
            </p>
            
            {/* Social Icons */}
            <div className="flex space-x-3">
              <a href={website.facebookUrl} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-zinc-900 hover:bg-yellow-500 hover:text-black flex items-center justify-center text-gray-400 transition-all border border-zinc-800">
                f
              </a>
              <a href={website.instagramUrl} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-zinc-900 hover:bg-yellow-500 hover:text-black flex items-center justify-center text-gray-400 transition-all border border-zinc-800">
                i
              </a>
              <a href={website.tiktokUrl} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-zinc-900 hover:bg-yellow-500 hover:text-black flex items-center justify-center text-gray-400 transition-all border border-zinc-800">
                t
              </a>
              <a href={website.messengerUrl} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-zinc-900 hover:bg-yellow-500 hover:text-black flex items-center justify-center text-gray-400 transition-all border border-zinc-800">
                m
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-sm font-semibold tracking-wider uppercase mb-5 border-b border-yellow-500/20 pb-2 inline-block">গুরুত্বপূর্ণ লিংকসমূহ</h4>
            <ul className="space-y-3.5 text-xs">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-yellow-400 transition-colors text-left w-full">হোমপেজ</button>
              </li>
              <li>
                <button onClick={() => onNavigate('shop')} className="hover:text-yellow-400 transition-colors text-left w-full">সকল ফ্যাশন কালেকশন</button>
              </li>
              <li>
                <button onClick={() => onNavigate('account')} className="hover:text-yellow-400 transition-colors text-left w-full">আমার প্রোফাইল ও অর্ডার ট্র্যাক</button>
              </li>
              <li>
                <button onClick={() => onNavigate('privacy')} className="hover:text-yellow-400 transition-colors text-left w-full">গোপনীয়তা নীতি</button>
              </li>
              <li>
                <button onClick={() => onNavigate('terms')} className="hover:text-yellow-400 transition-colors text-left w-full">ব্যবহারের শর্তাবলী</button>
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="text-white text-sm font-semibold tracking-wider uppercase mb-5 border-b border-yellow-500/20 pb-2 inline-block">যোগাযোগের ঠিকানা</h4>
            <ul className="space-y-4 text-xs">
              <li className="flex items-start gap-3">
                <Phone className="h-4.5 w-4.5 text-yellow-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-400">হেল্পলাইন নম্বর:</p>
                  <p className="text-yellow-400 font-semibold">{website.contactPhone}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4.5 w-4.5 text-yellow-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-400">ইমেইল ঠিকানা:</p>
                  <p className="text-white break-all">{website.contactEmail}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-4.5 w-4.5 text-yellow-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-400">সাপোর্ট টিম ও অফিস সময়:</p>
                  <p className="text-white">প্রতিদিন সকাল ০৯:০০টা - রাত ১০:০০টা</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white text-sm font-semibold tracking-wider uppercase mb-5 border-b border-yellow-500/20 pb-2 inline-block">নিউজলেটার সাবস্ক্রিপশন</h4>
            <p className="text-xs text-gray-400 mb-4">
              নতুন প্রোডাক্ট কালেকশন ও ঈদ ধামাকা ডিসকাউন্ট অফার পেতে এখনই আপনার ইমেইল দিয়ে সংযুক্ত থাকুন!
            </p>
            {subscribed ? (
              <div className="p-3 bg-yellow-500/10 text-yellow-400 text-xs rounded border border-yellow-500/20 text-center animate-pulse">
                🎉 ধন্যবাদ! আমাদের নিউজলেটারে সফলভাবে যুক্ত হয়েছেন।
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="আপনার ইমেইল দিন..."
                  className="bg-zinc-900 border border-zinc-800 text-xs text-white focus:outline-none focus:border-yellow-500 rounded py-2 px-3 w-full"
                />
                <button
                  type="submit"
                  className="bg-gradient-to-r from-yellow-600 to-yellow-400 hover:from-yellow-500 hover:to-yellow-300 text-black text-xs font-bold py-2 px-4 rounded transition-all whitespace-nowrap cursor-pointer"
                >
                  যুক্ত হোন
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Accepted Payment Logos */}
        <div className="mt-12 pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-[10px] uppercase tracking-wider text-gray-500 mb-2">নিরাপদ পেমেন্ট পার্টনারস</p>
            <div className="flex flex-wrap gap-2.5 justify-center md:justify-start text-xs font-bold text-gray-400 uppercase">
              {payment.codEnabled && <span className="bg-zinc-900 py-1 px-2.5 rounded border border-zinc-800">ক্যাশ অন ডেলিভারি</span>}
              {payment.bkashEnabled && <span className="bg-[#E2125D]/10 hover:bg-[#E2125D]/20 text-[#E2125D] py-1 px-2.5 rounded border border-[#E2125D]/20">বিকাশ</span>}
              {payment.nagadEnabled && <span className="bg-[#F15A22]/10 hover:bg-[#F15A22]/20 text-[#F15A22] py-1 px-2.5 rounded border border-[#F15A22]/20">নগদ</span>}
              {payment.rocketEnabled && <span className="bg-[#8C288E]/10 hover:bg-[#8C288E]/20 text-[#8C288E] py-1 px-2.5 rounded border border-[#8C288E]/20">রকেট</span>}
              {payment.sslCommerzEnabled && <span className="bg-blue-600/10 text-blue-400 py-1 px-2.5 rounded border border-blue-500/20">SSLCommerz</span>}
            </div>
          </div>
          
          {/* Copyrights */}
          <div className="text-center md:text-right text-xs text-gray-500">
            <p>© {new Date().getFullYear()} <span className="text-yellow-500">Luxury Fashion</span>. সর্বস্বত্ব সংরক্ষিত।</p>
            <p className="text-[10px] text-gray-600 mt-1">মজার ও নিরাপদ শপিং অভিজ্ঞতার বিশ্বস্ত অনলাইন প্ল্যাটফর্ম।</p>
          </div>
        </div>

      </div>
    </footer>
  );
};
