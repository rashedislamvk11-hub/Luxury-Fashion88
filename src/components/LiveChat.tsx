import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { MessageCircle, Send, X, ShieldCheck, User } from 'lucide-react';

export const LiveChat: React.FC = () => {
  const { chatMessages, sendChatMessage, currentUser } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom whenever new messages arrive
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const senderName = currentUser ? currentUser.name : 'ভিজিটর কাস্টমার';
    sendChatMessage(inputText, 'customer', senderName);
    const textSent = inputText;
    setInputText('');

    // Simulate auto AI response
    setTimeout(() => {
      let responseText = 'আপনার মেসেজটি সফলভাবে আমাদের কাস্টমার কেয়ার সার্ভারে পৌঁছেছে। আমাদের অনলাইন প্রতিনিধি ১-২ মিনিটের মধ্যে আপনার চ্যাটে যুক্ত হচ্ছেন। অনুগ্রহ করে লাইনে থাকুন।';
      
      const textLower = textSent.toLowerCase();
      if (textLower.includes('আবায়া') || textLower.includes('abaya')) {
        responseText = 'আমাদের প্রিমিয়াম দুবাই চেরি আবায়াগুলো অত্যন্ত জনপ্রিয়। ক্যাটাগরি মেনু থেকে "প্রিমিয়াম আবায়া" সিলেক্ট করে আপনি আমাদের সম্পূর্ণ ডিজাইন দেখতে পারেন। কোনো নির্দিষ্ট কালার কি আপনি খুঁজছেন?';
      } else if (textLower.includes('অর্ডার') || textLower.includes('order') || textLower.includes('ডেলিভারি')) {
        responseText = 'অর্ডার করতে যেকোনো পণ্যের নিচে থাকা "অর্ডার করুন" বাটনে ক্লিক করে আপনার নাম, মোবাইল নম্বর এবং ঠিকানা দিন। ৫০০০৳-এর উপরে অর্ডারে ডেলিভারি চার্জ একদম ফ্রি!';
      } else if (textLower.includes('ডিসকাউন্ট') || textLower.includes('কুপন') || textLower.includes('coupon')) {
        responseText = 'এখন আমাদের ডাবল ধামাকা অফার চলছে! চেকআউট করার সময় কুপন কোড "LUXURY10" ব্যবহার করলে আপনি পাচ্ছেন ১০% ইনস্ট্যান্ট ডিসকাউন্ট!';
      } else if (textLower.includes('বিকাশ') || textLower.includes('payment') || textLower.includes('টাকা')) {
        responseText = 'আমরা ক্যাশ অন ডেলিভারি এবং বিকাশ, নগদ ও রকেটের মাধ্যমে পেমেন্ট গ্রহণ করি। আপনার পছন্দমতো যেকোনো পেমেন্ট মেথড আপনি অর্ডার পেজে বেছে নিতে পারেন।';
      }

      sendChatMessage(responseText, 'admin', 'কাস্টমার সাপোর্ট');
    }, 2000);
  };

  return (
    <div id="live-chat-widget" className="fixed bottom-6 right-6 z-45 font-sans">
      
      {/* Mini Circle Trigger */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center justify-center bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-black rounded-full p-4 shadow-2xl hover:scale-115 transition-all duration-300 relative border border-yellow-300/40 cursor-pointer animate-bounce"
        >
          <MessageCircle className="h-6 w-6" />
          <span className="absolute -top-1.5 -right-1.5 bg-red-600 text-white font-bold text-[9px] w-5 h-5 rounded-full flex items-center justify-center border border-black animate-pulse">
            ১
          </span>
        </button>
      )}

      {/* Expanded Chat Box */}
      {isOpen && (
        <div className="bg-zinc-950 border border-yellow-500/20 w-[330px] sm:w-[360px] h-[460px] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fade-in-up">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-neutral-900 to-zinc-950 px-4 py-3 border-b border-yellow-500/10 flex justify-between items-center">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center text-yellow-500 font-bold text-sm">
                LF
              </div>
              <div>
                <h4 className="text-white text-xs font-bold font-display tracking-widest uppercase">Luxury Fashion</h4>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></span>
                  <p className="text-[10px] text-green-400 font-medium">অনলাইন হেল্প ডেসক</p>
                </div>
              </div>
            </div>
            
            <button 
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white p-1 rounded-full hover:bg-zinc-900 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Secure Shopping Banner */}
          <div className="bg-yellow-500/5 px-3 py-1.5 border-b border-yellow-500/10 flex items-center justify-center gap-1.5 text-[9px] text-yellow-400 font-medium">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            ২৪/৭ কাস্টমার সাপোর্ট এবং নিরাপদ ডাটা এনক্রিপশন সিস্টেম
          </div>

          {/* Message Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin scrollbar-thumb-zinc-800">
            {chatMessages.map((msg) => {
              const isAdmin = msg.sender === 'admin';
              return (
                <div key={msg.id} className={`flex items-start gap-2 ${isAdmin ? '' : 'flex-row-reverse'}`}>
                  {/* Icon */}
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                    isAdmin ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' : 'bg-zinc-800 text-gray-300'
                  }`}>
                    {isAdmin ? 'LF' : <User className="h-3 w-3" />}
                  </div>
                  
                  {/* Bubble */}
                  <div className="max-w-[75%]">
                    <p className="text-[9px] text-gray-500 mb-0.5 px-1">{msg.userName}</p>
                    <div className={`p-2.5 rounded-2xl text-xs leading-relaxed ${
                      isAdmin 
                        ? 'bg-zinc-900 text-gray-200 rounded-tl-none border border-zinc-800/80' 
                        : 'bg-yellow-500 text-black font-medium rounded-tr-none'
                    }`}>
                      {msg.text}
                    </div>
                    <p className="text-[8px] text-gray-600 mt-1 text-right px-1">{msg.timestamp}</p>
                  </div>
                </div>
              );
            })}
            <div ref={chatEndRef} />
          </div>

          {/* Footer Input */}
          <form onSubmit={handleSend} className="p-3 bg-zinc-900/60 border-t border-yellow-500/10 flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="মেসেজ টাইপ করুন..."
              className="bg-zinc-950 border border-zinc-800 text-xs text-white focus:outline-none focus:border-yellow-500/50 rounded-xl py-2 px-3 w-full"
            />
            <button
              type="submit"
              className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold p-2 rounded-xl transition-all flex items-center justify-center cursor-pointer shrink-0"
              title="মেসেজ পাঠান"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

        </div>
      )}

    </div>
  );
};
