import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { OrderItem, Order } from '../types';
import { 
  ShoppingBag, Tag, Truck, ShieldCheck, 
  CreditCard, ArrowLeft, Download, CheckCircle, Smartphone 
} from 'lucide-react';

interface CheckoutPageProps {
  onNavigate: (view: 'home' | 'shop' | 'cart' | 'wishlist' | 'account' | 'admin' | 'checkout' | 'privacy' | 'terms') => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ onNavigate }) => {
  const { 
    cart, coupons, delivery, payment, placeOrder, clearCart, currentUser, website 
  } = useApp();

  // User input states
  const [custName, setCustName] = useState(currentUser?.name || '');
  const [custPhone, setCustPhone] = useState(currentUser?.phone || '');
  const [custEmail, setCustEmail] = useState(currentUser?.email || '');
  const [custAddress, setCustAddress] = useState(currentUser?.savedAddress || '');
  const [district, setDistrict] = useState('dhaka'); // 'dhaka' or 'outside'
  
  // Payment states
  const [payMethod, setPayMethod] = useState<'cod' | 'bkash' | 'nagad' | 'rocket' | 'sslcommerz'>('cod');
  const [senderNumber, setSenderNumber] = useState('');
  const [trxId, setTrxId] = useState('');
  
  // Coupon states
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null);
  const [couponError, setCouponError] = useState('');

  // Finished order invoice state
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  if (cart.length === 0 && !placedOrder) {
    return (
      <div className="py-24 max-w-xl mx-auto px-4 text-center text-white font-sans">
        <ShoppingBag className="h-16 w-16 text-yellow-500 mx-auto mb-4 animate-bounce" />
        <h3 className="text-lg font-bold mb-1">আপনার শপিং ব্যাগ একদম খালি!</h3>
        <p className="text-xs text-gray-500 mb-6">আমাদের প্রিমিয়াম এক্সক্লুসিভ ফ্যাশন দেখতে শপে চলে যান।</p>
        <button
          onClick={() => onNavigate('shop')}
          className="bg-gradient-to-r from-yellow-600 to-yellow-400 text-black text-xs font-bold py-2.5 px-6 rounded-lg cursor-pointer"
        >
          কেনাকাটা শুরু করুন
        </button>
      </div>
    );
  }

  // Calculate order metrics
  const subtotal = cart.reduce((sum, item) => {
    const finalPrice = item.product.discountPrice || item.product.price;
    return sum + (finalPrice * item.quantity);
  }, 0);

  // Delivery charge calculation
  let deliveryCharge = district === 'dhaka' ? delivery.insideDhakaCharge : delivery.outsideDhakaCharge;
  if (delivery.isFreeDeliveryEnabled && subtotal >= delivery.freeDeliveryThreshold) {
    deliveryCharge = 0;
  }

  // Coupon discount calculation
  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.type === 'flat') {
      discountAmount = appliedCoupon.discountAmount;
    } else {
      discountAmount = Math.round(subtotal * (appliedCoupon.discountAmount / 100));
    }
  }

  const grandTotal = Math.max(0, subtotal + deliveryCharge - discountAmount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const found = coupons.find(c => c.code.toUpperCase() === couponInput.toUpperCase().trim());
    if (!found) {
      setCouponError('দুঃখিত, কুপন কোডটি সঠিক নয়!');
      setAppliedCoupon(null);
      return;
    }
    if (!found.isActive) {
      setCouponError('দুঃখিত, কুপন কোডটির মেয়াদ শেষ!');
      setAppliedCoupon(null);
      return;
    }
    if (subtotal < found.minPurchase) {
      setCouponError(`এই কুপন ব্যবহারের জন্য সর্বনিম্ন ক্রয়ের পরিমাণ ${found.minPurchase}৳ হতে হবে!`);
      setAppliedCoupon(null);
      return;
    }
    setAppliedCoupon(found);
    setCouponInput('');
  };

  const handlePlaceOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!custName.trim() || !custPhone.trim() || !custAddress.trim()) {
      alert('অনুগ্রহ করে লাল তারকা চিহ্নিত আবশ্যিক ঘরগুলো পূরণ করুন!');
      return;
    }

    // Map cart items
    const orderItems: OrderItem[] = cart.map(item => ({
      productId: item.product.id,
      productName: item.product.name,
      image: item.product.images[0],
      price: item.product.discountPrice || item.product.price,
      quantity: item.quantity,
      selectedSize: item.selectedSize,
      selectedColor: item.selectedColor
    }));

    const finalOrder = placeOrder({
      customerName: custName,
      customerEmail: custEmail || 'guest@luxuryfashion.com',
      customerPhone: custPhone,
      address: custAddress,
      district: district === 'dhaka' ? 'ঢাকা সিটি' : 'ঢাকার বাইরে / অন্যান্য জেলা',
      paymentMethod: payMethod,
      paymentNumber: payMethod !== 'cod' ? senderNumber : undefined,
      trxId: payMethod !== 'cod' ? trxId : undefined,
      items: orderItems,
      subtotal,
      deliveryCharge,
      discount: discountAmount,
      total: grandTotal,
      couponCode: appliedCoupon?.code
    });

    setPlacedOrder(finalOrder);
    clearCart();
  };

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

  const handlePrint = () => {
    if (!placedOrder) return;
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('পপ-আপ ব্লক করা হয়েছে! অনুগ্রহ করে ব্রাউজারে পপ-আপ অনুমোদন করুন।');
      return;
    }
    
    const htmlContent = `
      <html>
        <head>
          <title>Invoice - ${placedOrder.id}</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
            body {
              font-family: 'Inter', sans-serif;
              color: #1a1a1a;
              padding: 40px;
              margin: 0;
              background: #fff;
            }
            .header {
              display: flex;
              justify-content: space-between;
              align-items: flex-start;
              border-bottom: 2px solid #e5e7eb;
              padding-bottom: 20px;
              margin-bottom: 30px;
            }
            .logo {
              font-size: 24px;
              font-weight: 700;
              letter-spacing: 2px;
              color: #d97706;
              margin: 0;
              text-transform: uppercase;
            }
            .sublogo {
              font-size: 9px;
              letter-spacing: 3px;
              color: #78350f;
              margin: 2px 0 0 0;
            }
            .store-info {
              font-size: 11px;
              color: #4b5563;
              margin-top: 10px;
              line-height: 1.5;
            }
            .invoice-details {
              text-align: right;
            }
            .invoice-title {
              font-size: 28px;
              font-weight: 700;
              color: #111827;
              margin: 0 0 10px 0;
            }
            .details-grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 40px;
              margin-bottom: 30px;
            }
            .details-card {
              background: #f9fafb;
              border: 1px solid #e5e7eb;
              border-radius: 12px;
              padding: 16px;
            }
            .card-title {
              font-size: 12px;
              font-weight: 700;
              color: #d97706;
              text-transform: uppercase;
              margin: 0 0 10px 0;
              border-bottom: 1px solid #e5e7eb;
              padding-bottom: 6px;
            }
            .info-list {
              list-style: none;
              padding: 0;
              margin: 0;
              font-size: 12px;
              line-height: 1.6;
            }
            .info-list li {
              margin-bottom: 4px;
            }
            .info-label {
              color: #6b7280;
            }
            .info-value {
              font-weight: 600;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-bottom: 30px;
            }
            th {
              background: #f3f4f6;
              color: #111827;
              font-weight: 700;
              font-size: 11px;
              text-transform: uppercase;
              padding: 12px;
              text-align: left;
              border-bottom: 2px solid #e5e7eb;
            }
            td {
              padding: 12px;
              font-size: 12px;
              border-bottom: 1px solid #e5e7eb;
              color: #374151;
            }
            .text-center { text-align: center; }
            .text-right { text-align: right; }
            .font-mono { font-family: monospace; }
            .totals-wrapper {
              display: flex;
              justify-content: flex-end;
            }
            .totals-table {
              width: 300px;
              margin-bottom: 0;
            }
            .totals-table td {
              border: none;
              padding: 6px 12px;
            }
            .grand-total {
              font-size: 16px;
              font-weight: 700;
              color: #d97706;
              border-top: 1px solid #e5e7eb;
              padding-top: 10px !important;
            }
            .footer-note {
              text-align: center;
              font-size: 10px;
              color: #9ca3af;
              border-top: 1px solid #e5e7eb;
              padding-top: 20px;
              margin-top: 50px;
            }
            @media print {
              body { padding: 20px; }
              button { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <div>
              <h1 class="logo">${website.websiteName}</h1>
              <p class="sublogo">${website.logoSubtext || "PREMIUM WOMEN'S FASHION"}</p>
              <div class="store-info">
                বনানী, ঢাকা-১২১৩, বাংলাদেশ।<br>
                হেল্পলাইন: ${website.contactPhone}<br>
                ইমেইল: info@luxuryfashion.com
              </div>
            </div>
            <div class="invoice-details">
              <h2 class="invoice-title">চালান / ইনভয়েস</h2>
              <p style="margin: 0; font-size: 12px; line-height: 1.6;">
                <strong>অর্ডার নম্বর:</strong> <span class="font-mono">${placedOrder.id}</span><br>
                <strong>তারিখ ও সময়:</strong> ${placedOrder.orderDate}
              </p>
            </div>
          </div>

          <div class="details-grid">
            <div class="details-card">
              <h3 class="card-title">ডেলিভারির বিবরণ</h3>
              <ul class="info-list">
                <li><span class="info-label">গ্রাহকের নাম:</span> <span class="info-value">${placedOrder.customerName}</span></li>
                <li><span class="info-label">মোবাইল নম্বর:</span> <span class="info-value">${placedOrder.customerPhone}</span></li>
                <li><span class="info-label">ইমেইল:</span> <span class="info-value">${placedOrder.customerEmail}</span></li>
                <li><span class="info-label">ডেলিভারি এলাকা:</span> <span class="info-value">${placedOrder.district}</span></li>
                <li><span class="info-label">বিস্তারিত ঠিকানা:</span> <span class="info-value">${placedOrder.address}</span></li>
              </ul>
            </div>
            <div class="details-card">
              <h3 class="card-title">পেমেন্ট বিবরণ</h3>
              <ul class="info-list">
                <li><span class="info-label">পেমেন্ট মেথড:</span> <span class="info-value">${placedOrder.paymentMethod === 'cod' ? 'ক্যাশ অন ডেলিভারি (COD)' : placedOrder.paymentMethod.toUpperCase()}</span></li>
                ${placedOrder.paymentNumber ? `<li><span class="info-label">পেমেন্ট মোবাইল:</span> <span class="info-value">${placedOrder.paymentNumber}</span></li>` : ''}
                ${placedOrder.trxId ? `<li><span class="info-label">ট্রানজেকশন ID:</span> <span class="info-value font-mono">${placedOrder.trxId}</span></li>` : ''}
                <li><span class="info-label">অর্ডার স্ট্যাটাস:</span> <span class="info-value">${placedOrder.status.toUpperCase()}</span></li>
              </ul>
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th>আইটেম বিবরণ</th>
                <th class="text-center">সাইজ / কালার</th>
                <th class="text-center">মূল্য</th>
                <th class="text-center">পরিমাণ</th>
                <th class="text-right">মোট মূল্য</th>
              </tr>
            </thead>
            <tbody>
              ${placedOrder.items.map(item => `
                <tr>
                  <td><strong>${item.productName}</strong></td>
                  <td class="text-center">${item.selectedSize} / ${item.selectedColor}</td>
                  <td class="text-center font-mono">${item.price}৳</td>
                  <td class="text-center font-mono">${item.quantity}</td>
                  <td class="text-right font-mono"><strong>${item.price * item.quantity}৳</strong></td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          <div class="totals-wrapper">
            <table class="totals-table">
              <tr>
                <td>সাবটোটাল:</td>
                <td class="text-right font-mono">${placedOrder.subtotal}৳</td>
              </tr>
              <tr>
                <td>ডেলিভারি চার্জ:</td>
                <td class="text-right font-mono">${placedOrder.deliveryCharge === 0 ? 'ফ্রি' : placedOrder.deliveryCharge + '৳'}</td>
              </tr>
              ${placedOrder.discount > 0 ? `
                <tr style="color: #dc2626;">
                  <td>কুপন ডিসকাউন্ট:</td>
                  <td class="text-right font-mono">- ${placedOrder.discount}৳</td>
                </tr>
              ` : ''}
              <tr class="grand-total">
                <td><strong>সর্বমোট বিল:</strong></td>
                <td class="text-right font-mono"><strong>${placedOrder.total}৳</strong></td>
              </tr>
            </table>
          </div>

          <div class="footer-note">
            <p>ডেলিভারি সংক্রান্ত যেকোনো জিজ্ঞাসার জন্য আপনার অর্ডার আইডিটি আমাদের কাস্টমার কেয়ারে প্রদান করুন।</p>
            <p><strong>Luxury Fashion – নারীদের ফ্যাশনে বিশ্বস্ত অনলাইন আউটলেট।</strong></p>
          </div>

          <script>
            window.onload = function() {
              window.print();
            };
          </script>
        </body>
      </html>
    `;
    
    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };

  // ------------------------------------------
  // Invoice UI (Rendered on Successful Order)
  // ------------------------------------------
  if (placedOrder) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 font-sans text-white">
        
        {/* Print Only Friendly Wrapper */}
        <div className="bg-gradient-to-br from-zinc-950 to-neutral-900 border border-yellow-500/20 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden print:bg-white print:text-black print:border-none print:shadow-none print:p-0">
          
          <div className="text-center mb-8 print:hidden">
            <div className="w-16 h-16 rounded-full bg-green-500/10 border-2 border-green-500 text-green-500 flex items-center justify-center mx-auto mb-4 animate-scale-up">
              <CheckCircle className="h-10 w-10" />
            </div>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-yellow-400">আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে!</h2>
            <p className="text-xs text-gray-400 mt-1 leading-relaxed">
              ধন্যবাদ Luxury Fashion থেকে কেনাকাটা করার জন্য। আমরা খুব শীঘ্রই আপনার সাথে যোগাযোগ করে অর্ডারটি ডেলিভারির ব্যবস্থা করবো।
            </p>
          </div>

          {/* Printable Invoice Block */}
          <div id="invoice-block" className="space-y-6 print:text-black">
            
            {/* Invoice Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-zinc-800 pb-6 print:border-neutral-300">
              <div>
                <h3 className="font-serif text-2xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-600 print:text-black">
                  {website.websiteName}
                </h3>
                <p className="text-[10px] uppercase tracking-[0.2em] text-yellow-500 font-light mt-0.5 print:text-neutral-600">
                  {website.logoSubtext}
                </p>
                <p className="text-[10px] text-gray-500 mt-3 print:text-neutral-500">
                  বনানী, ঢাকা-১২১৩, বাংলাদেশ। হেল্পলাইন: {website.contactPhone}
                </p>
              </div>
              <div className="text-left sm:text-right text-xs">
                <p className="text-gray-400 print:text-neutral-500">অর্ডার নম্বর:</p>
                <p className="text-sm font-bold text-yellow-400 font-mono mb-2 print:text-black">{placedOrder.id}</p>
                <p className="text-gray-400 print:text-neutral-500">তারিখ ও সময়:</p>
                <p className="text-white font-medium print:text-neutral-800">{placedOrder.orderDate}</p>
              </div>
            </div>

            {/* Customer Details info block */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-zinc-900/50 p-5 rounded-2xl border border-zinc-800/80 print:bg-neutral-50 print:border-neutral-200 print:text-black">
              <div>
                <h4 className="text-xs font-bold text-yellow-500 mb-2.5">ডেলিভারির বিবরণ:</h4>
                <ul className="space-y-1.5 text-xs">
                  <li><span className="text-gray-400 print:text-neutral-500">গ্রাহকের নাম:</span> <span className="font-semibold text-white print:text-black">{placedOrder.customerName}</span></li>
                  <li><span className="text-gray-400 print:text-neutral-500">মোবাইল নম্বর:</span> <span className="font-semibold text-yellow-400 print:text-black">{placedOrder.customerPhone}</span></li>
                  <li><span className="text-gray-400 print:text-neutral-500">ইমেইল:</span> <span className="text-gray-300 print:text-black">{placedOrder.customerEmail}</span></li>
                  <li><span className="text-gray-400 print:text-neutral-500">জেলা/শহর:</span> <span className="text-gray-300 print:text-black">{placedOrder.district}</span></li>
                  <li><span className="text-gray-400 print:text-neutral-500">ডেলিভারি ঠিকানা:</span> <span className="text-gray-300 print:text-black">{placedOrder.address}</span></li>
                </ul>
              </div>
              <div className="text-left md:text-right">
                <h4 className="text-xs font-bold text-yellow-500 mb-2.5">পেমেন্ট স্ট্যাটাস:</h4>
                <ul className="space-y-1.5 text-xs md:inline-block md:text-left">
                  <li>
                    <span className="text-gray-400 print:text-neutral-500">পেমেন্ট মেথড:</span>{' '}
                    <span className="font-bold text-white uppercase print:text-black">
                      {placedOrder.paymentMethod === 'cod' ? 'ক্যাশ অন ডেলিভারি (COD)' : placedOrder.paymentMethod}
                    </span>
                  </li>
                  {placedOrder.paymentNumber && (
                    <li><span className="text-gray-400 print:text-neutral-500">পেমেন্ট মোবাইল:</span> <span className="font-semibold text-white print:text-black">{placedOrder.paymentNumber}</span></li>
                  )}
                  {placedOrder.trxId && (
                    <li><span className="text-gray-400 print:text-neutral-500">ট্যাক্স ট্রানজেকশন ID:</span> <span className="font-mono text-yellow-400 print:text-black">{placedOrder.trxId}</span></li>
                  )}
                  <li>
                    <span className="text-gray-400 print:text-neutral-500">অর্ডার স্ট্যাটাস:</span>{' '}
                    <span className="bg-yellow-500/10 text-yellow-400 text-[10px] font-bold px-2 py-0.5 rounded border border-yellow-500/20 uppercase print:text-black print:border-none print:p-0">
                      অপেক্ষমাণ (Pending)
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Invoice Items Table */}
            <div className="border border-zinc-800 rounded-2xl overflow-hidden print:border-neutral-200">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-zinc-900 text-yellow-500 text-xs print:bg-neutral-100 print:text-black">
                    <th className="p-3">আইটেম বিবরণ</th>
                    <th className="p-3 text-center">সাইজ/কালার</th>
                    <th className="p-3 text-center">মূল্য</th>
                    <th className="p-3 text-center">পরিমাণ</th>
                    <th className="p-3 text-right">মোট মূল্য</th>
                  </tr>
                </thead>
                <tbody className="text-xs text-gray-300 divide-y divide-zinc-850 print:text-black print:divide-neutral-200">
                  {placedOrder.items.map((item, idx) => (
                    <tr key={idx} className="hover:bg-zinc-900/10">
                      <td className="p-3 flex items-center gap-3">
                        <img 
                          src={item.image} 
                          alt={item.productName} 
                          referrerPolicy="no-referrer"
                          className="w-10 h-12 object-cover object-top rounded print:hidden" 
                        />
                        <span className="font-medium text-white print:text-black line-clamp-1">{item.productName}</span>
                      </td>
                      <td className="p-3 text-center text-[10px] text-gray-400 print:text-black font-semibold">
                        {item.selectedSize} / {item.selectedColor}
                      </td>
                      <td className="p-3 text-center font-mono">{toBanglaNum(item.price)}৳</td>
                      <td className="p-3 text-center font-mono">{toBanglaNum(item.quantity)}</td>
                      <td className="p-3 text-right font-mono text-white print:text-black font-bold">
                        {toBanglaNum(item.price * item.quantity)}৳
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Calculations summaries */}
            <div className="flex justify-end pt-4">
              <div className="w-64 space-y-2 text-xs">
                <div className="flex justify-between text-gray-400 print:text-neutral-500">
                  <span>সাবটোটাল:</span>
                  <span className="font-mono text-white print:text-black">{toBanglaNum(placedOrder.subtotal)}৳</span>
                </div>
                <div className="flex justify-between text-gray-400 print:text-neutral-500">
                  <span>ডেলিভারি চার্জ:</span>
                  <span className="font-mono text-white print:text-black">{placedOrder.deliveryCharge === 0 ? 'ফ্রি' : `${toBanglaNum(placedOrder.deliveryCharge)}৳`}</span>
                </div>
                {placedOrder.discount > 0 && (
                  <div className="flex justify-between text-red-500">
                    <span>কুপন ডিসকাউন্ট:</span>
                    <span className="font-mono">- {toBanglaNum(placedOrder.discount)}৳</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-bold text-yellow-400 border-t border-zinc-800 pt-2 print:border-neutral-300 print:text-black">
                  <span>সর্বমোট প্রদেয় বিল:</span>
                  <span className="font-mono text-base">{toBanglaNum(placedOrder.total)}৳</span>
                </div>
              </div>
            </div>

            {/* Bottom policy notice print */}
            <div className="text-center text-[9px] text-gray-500 pt-8 border-t border-zinc-800/60 print:border-neutral-200">
              <p>ডেলিভারি সংক্রান্ত যেকোনো জিজ্ঞাসার জন্য আপনার অর্ডার আইডিটি আমাদের সাপোর্টে প্রদান করুন।</p>
              <p className="font-bold text-yellow-500 mt-1 print:text-neutral-600">Luxury Fashion – নারীদের ফ্যাশনে বিশ্বস্ত অনলাইন আউটলেট।</p>
            </div>

          </div>

          {/* Download and Share Controls */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center print:hidden border-t border-zinc-900 pt-6">
            <button
              onClick={handlePrint}
              className="bg-zinc-900 hover:bg-zinc-800 border border-yellow-500/20 hover:border-yellow-500 text-yellow-400 text-xs font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="h-4.5 w-4.5" />
              ইনভয়েস বা চালান ডাউনলোড করুন
            </button>
            <button
              onClick={() => onNavigate('home')}
              className="bg-gradient-to-r from-yellow-600 to-yellow-400 text-black text-xs font-black py-3 px-8 rounded-xl hover:from-yellow-500 hover:to-yellow-300 transition-all cursor-pointer flex items-center justify-center gap-1"
            >
              <ArrowLeft className="h-4 w-4" />
              হোমপেজে ফিরে যান
            </button>
          </div>

        </div>

      </div>
    );
  }

  // ------------------------------------------
  // Checkout Checkout Form UI
  // ------------------------------------------
  return (
    <div id="checkout-form-page" className="bg-black text-white py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-500 mb-8 border-b border-zinc-900 pb-3">
          নিরাপদ চেকআউট সিস্টেম (বাংলা)
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Form Input Columns (7 Columns) */}
          <div className="lg:col-span-7 space-y-6">
            <form onSubmit={handlePlaceOrderSubmit} className="space-y-6">
              
              {/* Guest Checkout Notice Card */}
              <div className="bg-yellow-500/10 border border-yellow-500/30 p-5 rounded-2xl text-xs text-yellow-400 flex items-start gap-3.5 shadow-lg shadow-yellow-500/5 animate-fade-in">
                <CheckCircle className="h-5.5 w-5.5 shrink-0 text-yellow-500 mt-0.5" />
                <div>
                  <p className="font-bold text-sm text-yellow-400">✓ কোনো সাইন-আপ বা অ্যাকাউন্ট ছাড়াই সরাসরি অর্ডার সম্পন্ন করুন!</p>
                  <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">
                    গ্রাহকদের সুবিধার্থে Luxury Fashion-এ কোনো রকম ঝুটঝামেলা বা সাইন-আপ ছাড়া গেস্ট চেকআউট উন্মুক্ত রাখা হয়েছে। নিচের সাধারণ ফরমটি পূরণ করে সরাসরি আপনার প্রিমিয়াম অর্ডারটি সম্পন্ন করুন।
                  </p>
                </div>
              </div>

              {/* Delivery info */}
              <div className="bg-zinc-950/60 border border-zinc-900 p-6 sm:p-8 rounded-2xl space-y-4">
                <h3 className="text-sm font-bold text-yellow-500 border-b border-zinc-850 pb-2 flex items-center gap-2">
                  <Truck className="h-5 w-5 shrink-0" />
                  ডেলিভারি ও যোগাযোগের ঠিকানা
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="text-gray-400 block mb-1.5">গ্রাহকের নাম <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      required
                      value={custName}
                      onChange={(e) => setCustName(e.target.value)}
                      placeholder="আপনার পূর্ণ নাম..."
                      className="w-full bg-black border border-zinc-850 focus:outline-none focus:border-yellow-500/50 rounded-xl py-3 px-4 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 block mb-1.5">মোবাইল নম্বর <span className="text-red-500">*</span></label>
                    <input
                      type="tel"
                      required
                      value={custPhone}
                      onChange={(e) => setCustPhone(e.target.value)}
                      placeholder="সচল মোবাইল নম্বর..."
                      className="w-full bg-black border border-zinc-850 focus:outline-none focus:border-yellow-500/50 rounded-xl py-3 px-4 text-white font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="text-gray-400 block mb-1.5">ইমেইল ঠিকানা (ঐচ্ছিক)</label>
                    <input
                      type="email"
                      value={custEmail}
                      onChange={(e) => setCustEmail(e.target.value)}
                      placeholder="ইমেইল এড্রেস..."
                      className="w-full bg-black border border-zinc-850 focus:outline-none focus:border-yellow-500/50 rounded-xl py-3 px-4 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 block mb-1.5">ডেলিভারি এলাকা/জেলা <span className="text-red-500">*</span></label>
                    <select
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full bg-black border border-zinc-850 focus:outline-none focus:border-yellow-500/50 rounded-xl py-3 px-4 text-white cursor-pointer font-medium"
                    >
                      <option value="dhaka">ঢাকা সিটি (ইনসাইড ঢাকা)</option>
                      <option value="outside">ঢাকার বাইরে (অন্যান্য সকল জেলা)</option>
                    </select>
                  </div>
                </div>

                <div className="text-xs">
                  <label className="text-gray-400 block mb-1.5">বিস্তারিত ঠিকানা <span className="text-red-500">*</span></label>
                  <textarea
                    rows={3}
                    required
                    value={custAddress}
                    onChange={(e) => setCustAddress(e.target.value)}
                    placeholder="গ্রাম/রোড নম্বর, হাউজ নম্বর এবং এলাকার নাম বিস্তারিত লিখুন..."
                    className="w-full bg-black border border-zinc-850 focus:outline-none focus:border-yellow-500/50 rounded-xl py-3 px-4 text-white leading-relaxed"
                  />
                </div>
              </div>

              {/* Payment Methods */}
              <div className="bg-zinc-950/60 border border-zinc-900 p-6 sm:p-8 rounded-2xl space-y-4">
                <h3 className="text-sm font-bold text-yellow-500 border-b border-zinc-850 pb-2 flex items-center gap-2">
                  <CreditCard className="h-5 w-5 shrink-0" />
                  নিরাপদ পেমেন্ট গেটওয়ে নির্বাচন করুন
                </h3>

                <div className="space-y-3.5 text-xs">
                  {/* Cash On Delivery */}
                  {payment.codEnabled && (
                    <label className="flex items-start gap-3 bg-black border border-zinc-850 hover:border-yellow-500/20 p-4 rounded-xl cursor-pointer">
                      <input
                        type="radio"
                        name="payMethod"
                        checked={payMethod === 'cod'}
                        onChange={() => setPayMethod('cod')}
                        className="mt-1 accent-yellow-500 cursor-pointer"
                      />
                      <div>
                        <p className="font-bold text-white mb-0.5">ক্যাশ অন ডেলিভারি (Cash On Delivery)</p>
                        <p className="text-[10px] text-gray-500">প্রোডাক্ট হাতে পেয়ে ডেলিভারি ম্যানের কাছে মূল্য পরিশোধ করুন।</p>
                      </div>
                    </label>
                  )}

                  {/* bKash */}
                  {payment.bkashEnabled && (
                    <label className="flex items-start gap-3 bg-black border border-zinc-850 hover:border-yellow-500/20 p-4 rounded-xl cursor-pointer">
                      <input
                        type="radio"
                        name="payMethod"
                        checked={payMethod === 'bkash'}
                        onChange={() => setPayMethod('bkash')}
                        className="mt-1 accent-yellow-500 cursor-pointer"
                      />
                      <div className="w-full">
                        <div className="flex justify-between items-center mb-1">
                          <p className="font-bold text-[#E2125D]">বিকাশ পার্সোনাল মোবাইল পেমেন্ট</p>
                          <span className="text-[9px] bg-[#E2125D]/10 text-[#E2125D] font-bold px-2 py-0.5 rounded border border-[#E2125D]/20 uppercase">বিকাশ নম্বর: {payment.bkashNumber}</span>
                        </div>
                        <p className="text-[10px] text-gray-500 leading-relaxed">
                          প্রথমে আমাদের বিকাশ নম্বরে ({payment.bkashNumber}) সেন্ড মানি করুন। নিচে আপনার বিকাশ ওয়ালেট এবং ট্রানজেকশন আইডি (TrxID) দিন।
                        </p>
                      </div>
                    </label>
                  )}

                  {/* Nagad */}
                  {payment.nagadEnabled && (
                    <label className="flex items-start gap-3 bg-black border border-zinc-850 hover:border-yellow-500/20 p-4 rounded-xl cursor-pointer">
                      <input
                        type="radio"
                        name="payMethod"
                        checked={payMethod === 'nagad'}
                        onChange={() => setPayMethod('nagad')}
                        className="mt-1 accent-yellow-500 cursor-pointer"
                      />
                      <div className="w-full">
                        <div className="flex justify-between items-center mb-1">
                          <p className="font-bold text-[#F15A22]">নগদ পার্সোনাল মোবাইল পেমেন্ট</p>
                          <span className="text-[9px] bg-[#F15A22]/10 text-[#F15A22] font-bold px-2 py-0.5 rounded border border-[#F15A22]/20 uppercase">নগদ নম্বর: {payment.nagadNumber}</span>
                        </div>
                        <p className="text-[10px] text-gray-500 leading-relaxed">
                          প্রথমে আমাদের নগদ নম্বরে ({payment.nagadNumber}) সেন্ড মানি করুন। নিচে আপনার নগদ ওয়ালেট এবং ট্রানজেকশন আইডি (TrxID) দিন।
                        </p>
                      </div>
                    </label>
                  )}

                  {/* Rocket */}
                  {payment.rocketEnabled && (
                    <label className="flex items-start gap-3 bg-black border border-zinc-850 hover:border-yellow-500/20 p-4 rounded-xl cursor-pointer">
                      <input
                        type="radio"
                        name="payMethod"
                        checked={payMethod === 'rocket'}
                        onChange={() => setPayMethod('rocket')}
                        className="mt-1 accent-yellow-500 cursor-pointer"
                      />
                      <div className="w-full">
                        <div className="flex justify-between items-center mb-1">
                          <p className="font-bold text-[#8C288E]">রকেট পার্সোনাল পেমেন্ট</p>
                          <span className="text-[9px] bg-[#8C288E]/10 text-[#8C288E] font-bold px-2 py-0.5 rounded border border-[#8C288E]/20 uppercase">রকেট নম্বর: {payment.rocketNumber}</span>
                        </div>
                        <p className="text-[10px] text-gray-500 leading-relaxed">
                          প্রথমে আমাদের রকেট নম্বরে ({payment.rocketNumber}) সেন্ড মানি করুন। নিচে আপনার রকেট ওয়ালেট এবং ট্রানজেকশন আইডি (TrxID) দিন।
                        </p>
                      </div>
                    </label>
                  )}

                </div>

                {/* Mobile Money Inputs if not COD */}
                {payMethod !== 'cod' && (
                  <div className="bg-black p-4 rounded-xl border border-yellow-500/10 space-y-4 text-xs animate-fade-in">
                    <p className="text-yellow-400 font-bold flex items-center gap-1 text-[11px]">
                      <Smartphone className="h-4.5 w-4.5 shrink-0" />
                      অনুগ্রহ করে পেমেন্ট ভেরিফিকেশন তথ্য দিন:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-gray-400 block mb-1">যে নম্বর থেকে সেন্ড মানি করেছেন: <span className="text-red-500">*</span></label>
                        <input
                          type="tel"
                          required
                          value={senderNumber}
                          onChange={(e) => setSenderNumber(e.target.value)}
                          placeholder="ওয়ালেট মোবাইল নম্বর..."
                          className="w-full bg-zinc-950 border border-zinc-850 focus:outline-none focus:border-yellow-500/50 rounded-xl py-2.5 px-3.5 text-white font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-gray-400 block mb-1">ট্রানজেকশন আইডি (TrxID): <span className="text-red-500">*</span></label>
                        <input
                          type="text"
                          required
                          value={trxId}
                          onChange={(e) => setTrxId(e.target.value)}
                          placeholder="উদাহরণ: K8X9L7P..."
                          className="w-full bg-zinc-950 border border-zinc-850 focus:outline-none focus:border-yellow-500/50 rounded-xl py-2.5 px-3.5 text-white font-mono uppercase"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-400 text-black font-extrabold text-sm py-4 rounded-2xl cursor-pointer hover:from-yellow-500 hover:to-yellow-300 shadow-xl shadow-yellow-500/5 hover:scale-101 transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
              >
                <ShieldCheck className="h-5 w-5" />
                অর্ডার কনফার্ম করুন (Order Placed)
              </button>

            </form>
          </div>

          {/* Right Invoice Recap Columns (5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Bag list */}
            <div className="bg-zinc-950/60 border border-zinc-900 p-6 rounded-2xl">
              <h3 className="text-sm font-bold text-gray-200 border-b border-zinc-850 pb-2 mb-4 flex items-center justify-between">
                <span>শপিং ব্যাগ সামারি</span>
                <span className="text-xs bg-yellow-500/10 text-yellow-500 px-2.5 py-0.5 rounded border border-yellow-500/20 font-mono font-bold">
                  {toBanglaNum(cart.reduce((sum, i) => sum + i.quantity, 0))} টি পণ্য
                </span>
              </h3>

              <div className="divide-y divide-zinc-900 max-h-64 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-zinc-800">
                {cart.map((item, idx) => {
                  const finalPrice = item.product.discountPrice || item.product.price;
                  return (
                    <div key={idx} className="py-3 flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-3">
                        <img 
                          src={item.product.images[0]} 
                          alt={item.product.name} 
                          referrerPolicy="no-referrer"
                          className="w-10 h-12 object-cover object-top rounded border border-zinc-800 shrink-0" 
                        />
                        <div>
                          <p className="text-white font-semibold line-clamp-1">{item.product.name}</p>
                          <p className="text-[10px] text-gray-500 mt-0.5">সাইজ: {item.selectedSize} | কালার: {item.selectedColor}</p>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-yellow-400 font-bold font-mono">{formatPrice(finalPrice)}</p>
                        <p className="text-[10px] text-gray-500 mt-0.5">পরিমাণ: {toBanglaNum(item.quantity)}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Coupons Form */}
            <div className="bg-zinc-950/60 border border-zinc-900 p-6 rounded-2xl">
              <h3 className="text-sm font-bold text-gray-200 mb-3 flex items-center gap-1.5">
                <Tag className="h-4.5 w-4.5 text-yellow-500" />
                ডিসকাউন্ট কুপন কোড (Promo Code)
              </h3>

              {appliedCoupon ? (
                <div className="bg-yellow-500/10 border border-yellow-500/20 p-3.5 rounded-xl flex justify-between items-center animate-fade-in">
                  <div className="text-xs">
                    <p className="text-yellow-400 font-bold">কুপন "{appliedCoupon.code}" অ্যাক্টিভেটেড!</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">আপনি পাচ্ছেন {appliedCoupon.type === 'flat' ? `${appliedCoupon.discountAmount}৳` : `${appliedCoupon.discountAmount}%`} অতিরিক্ত ডিসকাউন্ট!</p>
                  </div>
                  <button 
                    onClick={() => setAppliedCoupon(null)}
                    className="text-red-500 hover:text-red-400 text-xs font-bold cursor-pointer px-2"
                  >
                    মুছুন
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="কুপন কোড লিখুন (যেমন: LUXURY10)..."
                    className="bg-black border border-zinc-850 text-xs text-white focus:outline-none focus:border-yellow-500/50 rounded-xl py-2.5 px-3.5 w-full uppercase placeholder:text-gray-600 font-semibold"
                  />
                  <button
                    type="submit"
                    className="bg-zinc-900 hover:bg-yellow-500 hover:text-black border border-yellow-500/20 hover:border-yellow-500 text-gray-200 text-xs font-bold py-2.5 px-5 rounded-xl transition-all whitespace-nowrap cursor-pointer shrink-0"
                  >
                    প্রয়োগ করুন
                  </button>
                </form>
              )}
              {couponError && <p className="text-red-500 text-[10px] mt-1.5 font-semibold">{couponError}</p>}
            </div>

            {/* Price Calculations recap card */}
            <div className="bg-zinc-950/60 border border-yellow-500/10 p-6 rounded-2xl space-y-3.5 text-xs">
              <h3 className="text-sm font-bold text-yellow-500 border-b border-zinc-850 pb-2 mb-4">পেমেন্ট সামারি (Payment Summary)</h3>
              
              <div className="flex justify-between text-gray-400">
                <span>মোট পণ্যের মূল্য (Subtotal):</span>
                <span className="font-mono text-white">{formatPrice(subtotal)}</span>
              </div>
              
              <div className="flex justify-between text-gray-400">
                <span>ডেলিভারি চার্জ (Delivery Charge):</span>
                <span className="font-mono text-white">
                  {deliveryCharge === 0 ? (
                    <span className="text-green-400 font-bold">ফ্রি ডেলিভারি</span>
                  ) : (
                    formatPrice(deliveryCharge)
                  )}
                </span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-red-500 font-semibold">
                  <span>কুপন ডিসকাউন্ট (Coupon Discount):</span>
                  <span className="font-mono">- {formatPrice(discountAmount)}</span>
                </div>
              )}

              <div className="flex justify-between text-sm font-extrabold text-yellow-400 border-t border-zinc-850 pt-3.5">
                <span>সর্বমোট বিল (Grand Total):</span>
                <span className="font-mono text-base">{formatPrice(grandTotal)}</span>
              </div>

              {/* Secure Notice */}
              <div className="bg-yellow-500/5 p-3 rounded-xl border border-yellow-500/10 text-[9px] text-gray-500 leading-relaxed flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-yellow-500 shrink-0" />
                <p>
                  আপনার প্রদানকৃত প্রতিটি পেমেন্ট এবং কাস্টমার ডাটা ১০০% নিরাপদ এবং এনক্রিপ্ট সিস্টেমের মাধ্যমে সংরক্ষিত।
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
