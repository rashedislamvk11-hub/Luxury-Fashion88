import React from 'react';
import { useApp } from '../context/AppContext';
import { MessageSquare } from 'lucide-react';

export const WhatsAppButton: React.FC = () => {
  const { website } = useApp();

  // Clean whatsapp number (remove non-digits, keep leading plus if present)
  const cleanNumber = website.whatsappNumber.replace(/[^0-9+]/g, '');
  const welcomeText = encodeURIComponent('আসসালামু আলাইকুম! Luxury Fashion, আমি আপনাদের প্রিমিয়াম কালেকশন সম্পর্কে জানতে চাচ্ছি।');
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${welcomeText}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-24 right-6 z-40 flex items-center justify-center bg-gradient-to-r from-green-600 to-emerald-500 hover:from-green-500 hover:to-emerald-400 text-white rounded-full p-3.5 shadow-2xl transition-all duration-300 hover:scale-110 border-2 border-yellow-400/20 group cursor-pointer"
      title="আমাদের সাথে হোয়াটসঅ্যাপে চ্যাট করুন"
      id="whatsapp-floating-btn"
    >
      <MessageSquare className="h-6 w-6" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-out text-xs font-bold font-sans whitespace-nowrap tracking-wide pl-0 group-hover:pl-2">
        হোয়াটসঅ্যাপ চ্যাট
      </span>
    </a>
  );
};
