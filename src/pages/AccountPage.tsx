import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Order } from '../types';
import { User, Lock, MapPin, ClipboardList, LogOut, CheckCircle, Clock, Truck, XCircle, Heart, Star } from 'lucide-react';

interface AccountPageProps {
  onNavigate: (view: 'home' | 'shop' | 'cart' | 'wishlist' | 'account' | 'admin' | 'checkout' | 'privacy' | 'terms') => void;
  onSelectProduct: (productId: string) => void;
}

export const AccountPage: React.FC<AccountPageProps> = ({ onNavigate, onSelectProduct }) => {
  const { 
    currentUser, registerCustomer, loginCustomer, logoutCustomer, 
    updateCustomerProfile, orders, products, toggleWishlist 
  } = useApp();

  // Authentication Switch
  const [isRegisterMode, setIsRegisterMode] = useState(false);

  // Form Inputs: Registration
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPass, setRegPass] = useState('');
  const [regMsg, setRegMsg] = useState({ success: false, text: '' });

  // Form Inputs: Login
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginMsg, setLoginMsg] = useState({ success: false, text: '' });

  // Profile Edit
  const [editName, setEditName] = useState(currentUser?.name || '');
  const [editPhone, setEditPhone] = useState(currentUser?.phone || '');
  const [editAddress, setEditAddress] = useState(currentUser?.savedAddress || '');
  const [editDistrict, setEditDistrict] = useState(currentUser?.district || 'dhaka');
  const [profileMsg, setProfileMsg] = useState('');

  // Password Change
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [passMsg, setPassMsg] = useState({ success: false, text: '' });

  // Tracked Order Details Expand State
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegMsg({ success: false, text: '' });
    const result = registerCustomer(regName, regEmail, regPhone, regPass);
    if (result.success) {
      setRegMsg({ success: true, text: result.message });
      // Reset
      setRegName('');
      setRegEmail('');
      setRegPhone('');
      setRegPass('');
    } else {
      setRegMsg({ success: false, text: result.message });
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginMsg({ success: false, text: '' });
    const result = loginCustomer(loginEmail, loginPass);
    if (result.success) {
      setLoginMsg({ success: true, text: result.message });
      // Sync edit inputs
      setTimeout(() => {
        setEditName(currentUser?.name || '');
        setEditPhone(currentUser?.phone || '');
        setEditAddress(currentUser?.savedAddress || '');
        setEditDistrict(currentUser?.district || 'dhaka');
      }, 500);
    } else {
      setLoginMsg({ success: false, text: result.message });
    }
  };

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileMsg('');
    updateCustomerProfile({
      name: editName,
      phone: editPhone,
      savedAddress: editAddress,
      district: editDistrict
    });
    setProfileMsg('আপনার প্রোফাইল তথ্য সফলভাবে আপডেট হয়েছে!');
    setTimeout(() => setProfileMsg(''), 4000);
  };

  const handlePasswordChangeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPassMsg({ success: false, text: '' });
    if (!newPass) return;
    updateCustomerProfile({
      passwordHash: newPass
    });
    setPassMsg({ success: true, text: 'পাসওয়ার্ড সফলভাবে পরিবর্তন করা হয়েছে!' });
    setOldPass('');
    setNewPass('');
    setTimeout(() => setPassMsg({ success: false, text: '' }), 4000);
  };

  // Filter orders matching the logged-in customer's phone or email
  const myOrders = orders.filter(o => 
    (currentUser && o.customerPhone === currentUser.phone) || 
    (currentUser && o.customerEmail.toLowerCase() === currentUser.email.toLowerCase())
  );

  // Filter wishlist products
  const myWishlistProducts = products.filter(p => currentUser?.wishlist?.includes(p.id));

  // Helpers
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

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return <span className="bg-amber-500/10 text-amber-500 text-[10px] font-bold px-2.5 py-1 rounded-full border border-amber-500/20">অপেক্ষমাণ (Pending)</span>;
      case 'processing':
        return <span className="bg-blue-500/10 text-blue-400 text-[10px] font-bold px-2.5 py-1 rounded-full border border-blue-500/20">প্রসেসিং (Processing)</span>;
      case 'delivered':
        return <span className="bg-green-600/10 text-green-400 text-[10px] font-bold px-2.5 py-1 rounded-full border border-green-700/20">ডেলিভারড (Delivered)</span>;
      case 'cancelled':
        return <span className="bg-red-600/10 text-red-500 text-[10px] font-bold px-2.5 py-1 rounded-full border border-red-500/20">বাতিল (Cancelled)</span>;
      default:
        return <span className="bg-zinc-850 text-gray-400 text-[10px] font-bold px-2.5 py-1 rounded-full border border-zinc-800">রিটার্নড</span>;
    }
  };

  // ------------------------------------------
  // Anonymous Portal: Login or Register
  // ------------------------------------------
  if (!currentUser) {
    return (
      <div className="bg-black text-white py-16 font-sans">
        <div className="max-w-md mx-auto px-4">
          <div className="bg-gradient-to-br from-zinc-950 to-neutral-900 border border-yellow-500/15 rounded-3xl p-8 shadow-2xl relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/5 rounded-full blur-2xl" />

            {/* Selector */}
            <div className="flex border-b border-zinc-850 mb-8 pb-1">
              <button
                onClick={() => setIsRegisterMode(false)}
                className={`flex-1 text-center font-bold text-sm pb-3.5 transition-all cursor-pointer ${
                  !isRegisterMode ? 'text-yellow-400 border-b-2 border-yellow-500 scale-102' : 'text-gray-500'
                }`}
              >
                কাস্টমার লগইন
              </button>
              <button
                onClick={() => setIsRegisterMode(true)}
                className={`flex-1 text-center font-bold text-sm pb-3.5 transition-all cursor-pointer ${
                  isRegisterMode ? 'text-yellow-400 border-b-2 border-yellow-500 scale-102' : 'text-gray-500'
                }`}
              >
                নতুন অ্যাকাউন্ট খুলুন
              </button>
            </div>

            {/* Login Box */}
            {!isRegisterMode ? (
              <div className="space-y-5">
                <h3 className="text-base font-serif font-bold text-center text-white mb-2">স্বাগতম Luxury Fashion-এ!</h3>
                <p className="text-[11px] text-gray-500 text-center leading-relaxed">আপনার অর্ডার হিস্ট্রি ট্র্যাক করতে এবং পেমেন্ট সেভ করতে আপনার ক্রেডিশনাল দিন।</p>

                {loginMsg.text && (
                  <div className={`p-3 text-xs rounded-xl border text-center ${
                    loginMsg.success ? 'bg-green-700/10 text-green-400 border-green-700/20' : 'bg-red-600/10 text-red-500 border-red-600/20'
                  }`}>
                    {loginMsg.text}
                  </div>
                )}

                <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="text-gray-400 block mb-1.5">ইমেইল ঠিকানা:</label>
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="email@example.com..."
                      className="w-full bg-black border border-zinc-850 focus:outline-none focus:border-yellow-500/50 rounded-xl py-3 px-4 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 block mb-1.5">পাসওয়ার্ড:</label>
                    <input
                      type="password"
                      required
                      value={loginPass}
                      onChange={(e) => setLoginPass(e.target.value)}
                      placeholder="পাসওয়ার্ড লিখুন..."
                      className="w-full bg-black border border-zinc-850 focus:outline-none focus:border-yellow-500/50 rounded-xl py-3 px-4 text-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-400 text-black font-extrabold py-3.5 rounded-xl cursor-pointer hover:from-yellow-500 hover:to-yellow-300 transition-all uppercase tracking-wider"
                  >
                    লগইন করুন
                  </button>
                </form>
              </div>
            ) : (
              /* Register Box */
              <div className="space-y-5">
                <h3 className="text-base font-serif font-bold text-center text-white mb-2">নতুন প্রোফাইল তৈরি করুন</h3>
                
                {regMsg.text && (
                  <div className={`p-3 text-xs rounded-xl border text-center ${
                    regMsg.success ? 'bg-green-700/10 text-green-400 border-green-700/20' : 'bg-red-600/10 text-red-500 border-red-600/20'
                  }`}>
                    {regMsg.text}
                  </div>
                )}

                <form onSubmit={handleRegisterSubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="text-gray-400 block mb-1.5">আপনার নাম:</label>
                    <input
                      type="text"
                      required
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      placeholder="পূর্ণ নাম লিখুন..."
                      className="w-full bg-black border border-zinc-850 focus:outline-none focus:border-yellow-500/50 rounded-xl py-3 px-4 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 block mb-1.5">ইমেইল ঠিকানা:</label>
                    <input
                      type="email"
                      required
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="email@example.com..."
                      className="w-full bg-black border border-zinc-850 focus:outline-none focus:border-yellow-500/50 rounded-xl py-3 px-4 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 block mb-1.5">মোবাইল নম্বর:</label>
                    <input
                      type="tel"
                      required
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      placeholder="সচল মোবাইল নম্বর..."
                      className="w-full bg-black border border-zinc-850 focus:outline-none focus:border-yellow-500/50 rounded-xl py-3 px-4 text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 block mb-1.5">পাসওয়ার্ড:</label>
                    <input
                      type="password"
                      required
                      value={regPass}
                      onChange={(e) => setRegPass(e.target.value)}
                      placeholder="নিরাপদ পাসওয়ার্ড তৈরি করুন..."
                      className="w-full bg-black border border-zinc-850 focus:outline-none focus:border-yellow-500/50 rounded-xl py-3 px-4 text-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-400 text-black font-extrabold py-3.5 rounded-xl cursor-pointer hover:from-yellow-500 hover:to-yellow-300 transition-all uppercase tracking-wider"
                  >
                    নিবন্ধন সম্পন্ন করুন
                  </button>
                </form>
              </div>
            )}

          </div>
        </div>
      </div>
    );
  }

  // ------------------------------------------
  // Logged In Portal: Dashboard & Order Logs
  // ------------------------------------------
  return (
    <div id="account-logged-portal" className="bg-black text-white py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper Greetings */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10 pb-6 border-b border-zinc-900">
          <div>
            <span className="text-xs text-yellow-500 font-bold uppercase tracking-wider">কাস্টমার পোর্টাল</span>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-white mt-1">
              স্বাগতম, {currentUser.name}!
            </h2>
            <p className="text-xs text-gray-500">আপনার অর্ডার ও প্রোফাইল সেটিংস এই ড্যাশবোর্ড থেকে নিয়ন্ত্রণ করুন।</p>
          </div>
          <button
            onClick={logoutCustomer}
            className="bg-zinc-900 hover:bg-red-600/10 text-gray-300 hover:text-red-500 border border-zinc-800 hover:border-red-500/20 text-xs font-bold py-2.5 px-5 rounded-xl flex items-center gap-2 transition-all cursor-pointer shrink-0"
          >
            <LogOut className="h-4 w-4" />
            লগআউট করুন
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Orders History tracking (7 Columns) */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="bg-zinc-950/60 border border-zinc-900 p-6 sm:p-8 rounded-2xl">
              <h3 className="text-sm font-bold text-yellow-500 border-b border-zinc-850 pb-3 mb-6 flex items-center gap-2">
                <ClipboardList className="h-5 w-5 shrink-0" />
                আমার অর্ডার ইতিহাস ও ট্র্যাকিং ({toBanglaNum(myOrders.length)})
              </h3>

              {myOrders.length === 0 ? (
                <div className="py-12 text-center text-xs text-gray-500">
                  <p className="mb-4">আপনি এখনো Luxury Fashion-এ কোনো অর্ডার করেননি!</p>
                  <button 
                    onClick={() => onNavigate('shop')}
                    className="bg-yellow-500 text-black font-bold px-5 py-2 rounded-lg cursor-pointer"
                  >
                    কালেকশন ব্রাউজ করুন
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {myOrders.map((order) => {
                    const isExpanded = expandedOrderId === order.id;
                    return (
                      <div 
                        key={order.id}
                        className="bg-black border border-zinc-850 rounded-xl overflow-hidden transition-all duration-300"
                      >
                        {/* Header Box */}
                        <div 
                          onClick={() => setExpandedOrderId(isExpanded ? null : order.id)}
                          className="p-4 flex flex-wrap justify-between items-center gap-4 cursor-pointer hover:bg-zinc-900/40"
                        >
                          <div className="text-xs">
                            <p className="font-bold text-gray-300 font-mono">অর্ডার নম্বর: {order.id}</p>
                            <p className="text-[10px] text-gray-500 mt-1">{order.orderDate}</p>
                          </div>
                          
                          <div className="flex items-center gap-4 text-xs">
                            <span className="font-bold text-yellow-400 font-mono">{formatPrice(order.total)}</span>
                            {getStatusBadge(order.status)}
                          </div>
                        </div>

                        {/* Expanded details (cart products list inside order) */}
                        {isExpanded && (
                          <div className="p-4 bg-zinc-950 border-t border-zinc-850 space-y-4 text-xs animate-fade-in">
                            <div className="border-b border-zinc-900 pb-3 mb-2">
                              <p className="font-semibold text-gray-400 mb-2">অর্ডারকৃত পণ্য তালিকা:</p>
                              <div className="space-y-2.5">
                                {order.items.map((item, idx) => (
                                  <div key={idx} className="flex justify-between items-center">
                                    <div>
                                      <p className="text-white font-medium">{item.productName}</p>
                                      <p className="text-[10px] text-gray-500">সাইজ: {item.selectedSize} | কালার: {item.selectedColor} | পরিমাণ: {toBanglaNum(item.quantity)}</p>
                                    </div>
                                    <span className="font-mono text-gray-300">{formatPrice(item.price * item.quantity)}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Address detail */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[11px] text-gray-400">
                              <div>
                                <p className="font-bold text-white mb-1">ডেলিভারি ঠিকানা:</p>
                                <p>{order.address}</p>
                                <p className="mt-1 font-bold">ফোন: {order.customerPhone}</p>
                              </div>
                              <div className="sm:text-right">
                                <p className="font-bold text-white mb-1">পেমেন্ট মেথড:</p>
                                <p className="uppercase">{order.paymentMethod === 'cod' ? 'ক্যাশ অন ডেলিভারি' : order.paymentMethod}</p>
                                {order.trxId && <p className="mt-1 font-mono">TrxID: {order.trxId}</p>}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Wishlist management */}
            <div className="bg-zinc-950/60 border border-zinc-900 p-6 sm:p-8 rounded-2xl">
              <h3 className="text-sm font-bold text-yellow-400 border-b border-zinc-850 pb-3 mb-6 flex items-center gap-2">
                <Heart className="h-5 w-5 shrink-0" fill="currentColor" />
                আমার পছন্দের ড্রেসসমূহ (Wishlist)
              </h3>

              {myWishlistProducts.length === 0 ? (
                <p className="text-center text-xs text-gray-500 py-6">আপনার পছন্দের তালিকায় কোনো পণ্য যুক্ত করা নেই।</p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {myWishlistProducts.map((p) => (
                    <div 
                      key={p.id}
                      onClick={() => onSelectProduct(p.id)}
                      className="bg-black border border-zinc-850 hover:border-yellow-500/20 rounded-xl p-3 flex flex-col justify-between cursor-pointer group"
                    >
                      <div className="aspect-[4/5] rounded-lg overflow-hidden bg-zinc-950 mb-2 relative">
                        <img src={p.images[0]} alt={p.name} referrerPolicy="no-referrer" className="w-full h-full object-cover object-top" />
                        <button
                          onClick={(e) => { e.stopPropagation(); toggleWishlist(p.id); }}
                          className="absolute top-1.5 right-1.5 bg-black/80 hover:bg-red-600 text-white p-1 rounded-full cursor-pointer transition-colors"
                        >
                          ✕
                        </button>
                      </div>
                      <div>
                        <h4 className="text-[10px] text-gray-300 font-semibold truncate group-hover:text-yellow-400">{p.name}</h4>
                        <p className="text-xs font-bold text-yellow-500 mt-1 font-mono">{formatPrice(p.discountPrice || p.price)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Right Column: Settings, Addresses, Security (5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Account Profile Edit form */}
            <div className="bg-zinc-950/60 border border-zinc-900 p-6 rounded-2xl">
              <h3 className="text-sm font-bold text-gray-200 border-b border-zinc-850 pb-2 mb-4 flex items-center gap-2">
                <User className="h-4.5 w-4.5 text-yellow-500 shrink-0" />
                প্রোফাইল সেটিংস আপডেট
              </h3>

              {profileMsg && (
                <div className="p-2.5 bg-green-700/10 text-green-400 border border-green-700/20 text-xs rounded-xl mb-4 text-center">
                  {profileMsg}
                </div>
              )}

              <form onSubmit={handleProfileUpdate} className="space-y-4 text-xs">
                <div>
                  <label className="text-gray-400 block mb-1">পূর্ণ নাম:</label>
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full bg-black border border-zinc-850 focus:outline-none focus:border-yellow-500/50 rounded-xl py-2.5 px-3.5 text-white font-medium"
                  />
                </div>
                <div>
                  <label className="text-gray-400 block mb-1">মোবাইল নম্বর:</label>
                  <input
                    type="tel"
                    required
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    className="w-full bg-black border border-zinc-850 focus:outline-none focus:border-yellow-500/50 rounded-xl py-2.5 px-3.5 text-white font-mono"
                  />
                </div>
                <div>
                  <label className="text-gray-400 block mb-1">ডেলিভারি এরিয়া/জেলা:</label>
                  <select
                    value={editDistrict}
                    onChange={(e) => setEditDistrict(e.target.value)}
                    className="w-full bg-black border border-zinc-850 focus:outline-none focus:border-yellow-500/50 rounded-xl py-2.5 px-3.5 text-white cursor-pointer"
                  >
                    <option value="dhaka">ঢাকা সিটি</option>
                    <option value="outside">ঢাকার বাইরে</option>
                  </select>
                </div>
                <div>
                  <label className="text-gray-400 block mb-1">সংরক্ষিত ডেলিভারি ঠিকানা:</label>
                  <textarea
                    rows={3}
                    value={editAddress}
                    onChange={(e) => setEditAddress(e.target.value)}
                    placeholder="আপনার পূর্ণ ডেলিভারি ঠিকানা..."
                    className="w-full bg-black border border-zinc-850 focus:outline-none focus:border-yellow-500/50 rounded-xl py-2.5 px-3.5 text-white font-light"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-zinc-900 hover:bg-yellow-500 hover:text-black border border-yellow-500/20 hover:border-yellow-500 text-gray-200 font-bold py-2.5 rounded-xl cursor-pointer transition-all"
                >
                  প্রোফাইল আপডেট করুন
                </button>
              </form>
            </div>

            {/* Security Change Password */}
            <div className="bg-zinc-950/60 border border-zinc-900 p-6 rounded-2xl">
              <h3 className="text-sm font-bold text-gray-200 border-b border-zinc-850 pb-2 mb-4 flex items-center gap-2">
                <Lock className="h-4.5 w-4.5 text-yellow-500 shrink-0" />
                নিরাপত্তা ও পাসওয়ার্ড পরিবর্তন
              </h3>

              {passMsg.text && (
                <div className={`p-2.5 text-xs rounded-xl border text-center mb-4 ${
                  passMsg.success ? 'bg-green-700/10 text-green-400 border-green-700/20' : 'bg-red-600/10 text-red-500 border-red-600/20'
                }`}>
                  {passMsg.text}
                </div>
              )}

              <form onSubmit={handlePasswordChangeSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="text-gray-400 block mb-1">নতুন পাসওয়ার্ড তৈরি করুন:</label>
                  <input
                    type="password"
                    required
                    value={newPass}
                    onChange={(e) => setNewPass(e.target.value)}
                    placeholder="নতুন পাসওয়ার্ড দিন..."
                    className="w-full bg-black border border-zinc-850 focus:outline-none focus:border-yellow-500/50 rounded-xl py-2.5 px-3.5 text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-zinc-900 hover:bg-yellow-500 hover:text-black border border-yellow-500/20 hover:border-yellow-500 text-gray-200 font-bold py-2.5 rounded-xl cursor-pointer transition-all"
                >
                  পাসওয়ার্ড পরিবর্তন করুন
                </button>
              </form>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
