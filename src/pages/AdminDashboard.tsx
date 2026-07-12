import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Product, Order, Coupon, Category, Customer } from '../types';
import { 
  TrendingUp, CircleDollarSign, CalendarDays, ShoppingBag, 
  Users, Eye, Sparkles, PlusCircle, Trash2, Edit2, 
  CheckCircle2, XCircle, ArrowRightLeft, ShieldAlert, BookOpen, 
  Settings, Key, Image, MessageSquare, Megaphone, Truck, Percent, FolderOpen
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const {
    products, coupons, banners, delivery, payment, website, orders, customers, categories,
    isAdminLoggedIn, adminNeedsPasswordChange, chatMessages, visitorsCount, loginAdmin,
    changeAdminPassword, logoutAdmin, addProduct, updateProduct, deleteProduct,
    bulkImportProducts, addCoupon, deleteCoupon, updateBanners, updateDelivery,
    updatePayment, updateWebsite, updateOrderStatus, deleteOrder, sendChatMessage,
    addCategory, updateCategory, deleteCategory, addCustomer, updateCustomer, deleteCustomer
  } = useApp();

  // Login form states
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [loginError, setLoginError] = useState('');
  const [forcePassChange, setForcePassChange] = useState(false);
  const [newAdminPassInput, setNewAdminPassInput] = useState('');

  // Active Menu Tab state
  const [activeMenu, setActiveMenu] = useState<'stats' | 'products' | 'categories' | 'customers' | 'orders' | 'banners' | 'marketing' | 'payments' | 'delivery' | 'settings' | 'chats'>('stats');

  // Order List Filter
  const [orderFilter, setOrderFilter] = useState<'all' | 'pending' | 'processing' | 'delivered' | 'cancelled'>('all');

  // Real-time order notification alert
  const [orderAlert, setOrderAlert] = useState<Order | null>(null);

  // Edit / Create Product state
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  
  // Product Form states
  const [prodName, setProdName] = useState('');
  const [prodCategory, setProdCategory] = useState('প্রিমিয়াম আবায়া');
  const [prodDescription, setProdDescription] = useState('');
  const [prodFabric, setProdFabric] = useState('');
  const [prodCare, setProdCare] = useState('');
  const [prodImages, setProdImages] = useState(''); // comma-separated
  const [prodVideo, setProdVideo] = useState('');
  const [prodSizes, setProdSizes] = useState('S, M, L, XL'); // comma-separated
  const [prodColors, setProdColors] = useState('কালো, মেরুন'); // comma-separated
  const [prodPrice, setProdPrice] = useState(3500);
  const [prodDiscount, setProdDiscount] = useState<number | undefined>(undefined);
  const [prodStock, setProdStock] = useState(10);
  const [prodNew, setProdNew] = useState(true);
  const [prodBest, setProdBest] = useState(false);
  const [prodTrend, setProdTrend] = useState(false);
  const [prodExclusive, setProdExclusive] = useState(false);

  // Category CRUD states
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [catName, setCatName] = useState('');
  const [catSlug, setCatSlug] = useState('');
  const [catImage, setCatImage] = useState('');

  // Customer CRUD states
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [custName, setCustName] = useState('');
  const [custEmail, setCustEmail] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custAddress, setCustAddress] = useState('');
  const [custDistrict, setCustDistrict] = useState('');

  // Real-time order notification subscription effect
  React.useEffect(() => {
    const handleNewOrderAlert = (e: Event) => {
      const customEvent = e as CustomEvent<Order>;
      if (customEvent.detail) {
        setOrderAlert(customEvent.detail);
        // Automatically hide alert after 8 seconds
        setTimeout(() => {
          setOrderAlert(prev => prev && prev.id === customEvent.detail.id ? null : prev);
        }, 8000);
      }
    };
    window.addEventListener('admin-new-order-alert', handleNewOrderAlert);
    return () => {
      window.removeEventListener('admin-new-order-alert', handleNewOrderAlert);
    };
  }, []);

  // Bulk Import state
  const [bulkJson, setBulkJson] = useState('');
  const [bulkStatus, setBulkStatus] = useState({ show: false, success: false, text: '' });

  // Admin chat response state
  const [chatReplyInput, setChatReplyInput] = useState('');

  // Coupon Creation states
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponAmount, setNewCouponAmount] = useState(500);
  const [newCouponType, setNewCouponType] = useState<'flat' | 'percentage'>('flat');
  const [newCouponMin, setNewCouponMin] = useState(3000);

  // General state variables
  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');

  // Local state for Banners
  const [localBanners, setLocalBanners] = useState(banners);
  const [sliderText, setSliderText] = useState(banners.sliders.join(', '));

  // Local state for Delivery
  const [localDelivery, setLocalDelivery] = useState(delivery);

  // Local state for Payment
  const [localPayment, setLocalPayment] = useState(payment);

  // Local state for Website (including SEO settings)
  const [localWebsite, setLocalWebsite] = useState(website);

  React.useEffect(() => {
    setLocalBanners(banners);
    setSliderText(banners.sliders.join(', '));
  }, [banners]);

  React.useEffect(() => {
    setLocalDelivery(delivery);
  }, [delivery]);

  React.useEffect(() => {
    setLocalPayment(payment);
  }, [payment]);

  React.useEffect(() => {
    setLocalWebsite(website);
  }, [website]);

  const handleSaveBanners = () => {
    const finalSliders = sliderText.split(',').map(s => s.trim()).filter(Boolean);
    const updated = { ...localBanners, sliders: finalSliders };
    updateBanners(updated);
    triggerSuccessBanner();
  };

  const handleSaveDelivery = () => {
    updateDelivery(localDelivery);
    triggerSuccessBanner();
  };

  const handleSavePayment = () => {
    updatePayment(localPayment);
    triggerSuccessBanner();
  };

  const handleSaveWebsite = () => {
    updateWebsite(localWebsite);
    triggerSuccessBanner();
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const res = loginAdmin(adminEmail, adminPass);
    if (res.success) {
      if (res.forceChange) {
        setForcePassChange(true);
      }
    } else {
      setLoginError(res.message);
    }
  };

  const handleForcePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminPassInput.trim()) return;
    const res = changeAdminPassword(newAdminPassInput);
    if (res.success) {
      setForcePassChange(false);
      setNewAdminPassInput('');
    }
  };

  const printAdminInvoice = (order: Order) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('পপ-আপ ব্লক করা হয়েছে! অনুগ্রহ করে ব্রাউজারে পপ-আপ অনুমোদন করুন।');
      return;
    }
    
    const htmlContent = `
      <html>
        <head>
          <title>Invoice - ${order.id}</title>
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
                <strong>অর্ডার নম্বর:</strong> <span class="font-mono">${order.id}</span><br>
                <strong>তারিখ ও সময়:</strong> ${order.orderDate}
              </p>
            </div>
          </div>

          <div class="details-grid">
            <div class="details-card">
              <h3 class="card-title">ডেলিভারির বিবরণ</h3>
              <ul class="info-list">
                <li><span class="info-label">গ্রাহকের নাম:</span> <span class="info-value">${order.customerName}</span></li>
                <li><span class="info-label">মোবাইল নম্বর:</span> <span class="info-value">${order.customerPhone}</span></li>
                <li><span class="info-label">ইমেইল:</span> <span class="info-value">${order.customerEmail}</span></li>
                <li><span class="info-label">ডেলিভারি এলাকা:</span> <span class="info-value">${order.district}</span></li>
                <li><span class="info-label">বিস্তারিত ঠিকানা:</span> <span class="info-value">${order.address}</span></li>
              </ul>
            </div>
            <div class="details-card">
              <h3 class="card-title">পেমেন্ট বিবরণ</h3>
              <ul class="info-list">
                <li><span class="info-label">পেমেন্ট মেথড:</span> <span class="info-value">${order.paymentMethod === 'cod' ? 'ক্যাশ অন ডেলিভারি (COD)' : order.paymentMethod.toUpperCase()}</span></li>
                ${order.paymentNumber ? `<li><span class="info-label">পেমেন্ট মোবাইল:</span> <span class="info-value">${order.paymentNumber}</span></li>` : ''}
                ${order.trxId ? `<li><span class="info-label">ট্রানজেকশন ID:</span> <span class="info-value font-mono">${order.trxId}</span></li>` : ''}
                <li><span class="info-label">অর্ডার স্ট্যাটাস:</span> <span class="info-value">${order.status.toUpperCase()}</span></li>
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
              ${order.items.map(item => `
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
                <td class="text-right font-mono">${order.subtotal}৳</td>
              </tr>
              <tr>
                <td>ডেলিভারি চার্জ:</td>
                <td class="text-right font-mono">${order.deliveryCharge === 0 ? 'ফ্রি' : order.deliveryCharge + '৳'}</td>
              </tr>
              ${order.discount > 0 ? `
                <tr style="color: #dc2626;">
                  <td>কুপন ডিসকাউন্ট:</td>
                  <td class="text-right font-mono">- ${order.discount}৳</td>
                </tr>
              ` : ''}
              <tr class="grand-total">
                <td><strong>সর্বমোট বিল:</strong></td>
                <td class="text-right font-mono"><strong>${order.total}৳</strong></td>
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

  // Convert numbers to Bangla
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

  // Stats calculation
  const totalOrdersCount = orders.length;
  const pendingOrders = orders.filter(o => o.status === 'pending');
  const processingOrders = orders.filter(o => o.status === 'processing');
  const deliveredOrders = orders.filter(o => o.status === 'delivered');
  const cancelledOrders = orders.filter(o => o.status === 'cancelled');

  const totalSalesCount = deliveredOrders.length;
  const totalRevenue = deliveredOrders.reduce((sum, o) => sum + o.total, 0);

  // Product submission
  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const imgsList = prodImages.split(',').map(s => s.trim()).filter(Boolean);
    const sizesList = prodSizes.split(',').map(s => s.trim()).filter(Boolean);
    const colorsList = prodColors.split(',').map(s => s.trim()).filter(Boolean);

    const prodData = {
      name: prodName,
      category: prodCategory,
      description: prodDescription,
      fabricDetails: prodFabric,
      careInstructions: prodCare,
      images: imgsList.length > 0 ? imgsList : ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=1000'],
      videoUrl: prodVideo || undefined,
      sizes: sizesList,
      colors: colorsList,
      price: Number(prodPrice),
      discountPrice: prodDiscount ? Number(prodDiscount) : undefined,
      stock: Number(prodStock),
      isNewArrival: prodNew,
      isBestSeller: prodBest,
      isTrending: prodTrend,
      isExclusive: prodExclusive
    };

    if (editingProduct) {
      updateProduct({
        ...editingProduct,
        ...prodData
      });
    } else {
      addProduct(prodData);
    }

    // Reset Modal
    setIsProductModalOpen(false);
    setEditingProduct(null);
    clearProductForm();
  };

  const clearProductForm = () => {
    setProdName('');
    setProdDescription('');
    setProdFabric('');
    setProdCare('');
    setProdImages('');
    setProdVideo('');
    setProdSizes('S, M, L, XL');
    setProdColors('কালো, মেরুন');
    setProdPrice(3500);
    setProdDiscount(undefined);
    setProdStock(10);
    setProdNew(true);
    setProdBest(false);
    setProdTrend(false);
    setProdExclusive(false);
  };

  const handleEditClick = (p: Product) => {
    setEditingProduct(p);
    setProdName(p.name);
    setProdCategory(p.category);
    setProdDescription(p.description);
    setProdFabric(p.fabricDetails);
    setProdCare(p.careInstructions);
    setProdImages(p.images.join(', '));
    setProdVideo(p.videoUrl || '');
    setProdSizes(p.sizes.join(', '));
    setProdColors(p.colors.join(', '));
    setProdPrice(p.price);
    setProdDiscount(p.discountPrice);
    setProdStock(p.stock);
    setProdNew(p.isNewArrival);
    setProdBest(p.isBestSeller);
    setProdTrend(p.isTrending);
    setProdExclusive(p.isExclusive);
    setIsProductModalOpen(true);
  };

  const handleBulkImportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBulkStatus({ show: false, success: false, text: '' });
    if (!bulkJson.trim()) return;
    const ok = bulkImportProducts(bulkJson);
    if (ok) {
      setBulkStatus({ show: true, success: true, text: 'অভিনন্দন! আপনার বাল্ক পণ্যের ডাটা সফলভাবে ডাটাবেজে যুক্ত হয়েছে।' });
      setBulkJson('');
    } else {
      setBulkStatus({ show: true, success: false, text: 'দুঃখিত, JSON কোডটির ফরম্যাট সঠিক নয়। অনুগ্রহ করে আবার চেক করুন।' });
    }
  };

  const handleSendChatReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatReplyInput.trim()) return;
    sendChatMessage(chatReplyInput, 'admin', 'অ্যাডমিন প্রতিনিধি');
    setChatReplyInput('');
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim()) return;
    addCoupon({
      code: newCouponCode.toUpperCase().trim(),
      discountAmount: Number(newCouponAmount),
      type: newCouponType,
      minPurchase: Number(newCouponMin),
      isActive: true
    });
    setNewCouponCode('');
    triggerSuccessBanner();
  };

  const triggerSuccessBanner = () => {
    setSaveSuccessMsg('আপনার সকল পরিবর্তন সফলভাবে সংরক্ষিত হয়েছে!');
    setTimeout(() => setSaveSuccessMsg(''), 4000);
  };

  // Category CRUD Handlers
  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName.trim()) return;
    const catData = {
      name: catName,
      slug: catSlug.trim() || catName.toLowerCase().replace(/\s+/g, '-'),
      image: catImage
    };

    let success = false;
    if (editingCategory) {
      const res = await updateCategory({ ...editingCategory, ...catData });
      success = res.success;
    } else {
      const res = await addCategory(catData);
      success = res.success;
    }

    if (success) {
      setIsCategoryModalOpen(false);
      setEditingCategory(null);
      setCatName('');
      setCatSlug('');
      setCatImage('');
      triggerSuccessBanner();
    }
  };

  const handleEditCategoryClick = (cat: Category) => {
    setEditingCategory(cat);
    setCatName(cat.name);
    setCatSlug(cat.slug);
    setCatImage(cat.image || '');
    setIsCategoryModalOpen(true);
  };

  const handleDeleteCategoryClick = async (id: string) => {
    if (confirm('আপনি কি নিশ্চিতভাবে এই ক্যাটাগরি মুছে ফেলতে চান?')) {
      const res = await deleteCategory(id);
      if (res.success) {
        triggerSuccessBanner();
      }
    }
  };

  // Customer CRUD Handlers
  const handleSaveCustomer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!custName.trim() || !custEmail.trim() || !custPhone.trim()) return;
    const custData = {
      name: custName,
      email: custEmail.trim().toLowerCase(),
      phone: custPhone,
      savedAddress: custAddress,
      district: custDistrict
    };

    let success = false;
    if (editingCustomer) {
      const res = await updateCustomer(editingCustomer.id, custData);
      success = res.success;
    } else {
      const res = await addCustomer(custData);
      success = res.success;
    }

    if (success) {
      setIsCustomerModalOpen(false);
      setEditingCustomer(null);
      setCustName('');
      setCustEmail('');
      setCustPhone('');
      setCustAddress('');
      setCustDistrict('');
      triggerSuccessBanner();
    }
  };

  const handleEditCustomerClick = (cust: Customer) => {
    setEditingCustomer(cust);
    setCustName(cust.name);
    setCustEmail(cust.email);
    setCustPhone(cust.phone);
    setCustAddress(cust.savedAddress || '');
    setCustDistrict(cust.district || '');
    setIsCustomerModalOpen(true);
  };

  const handleDeleteCustomerClick = async (uid: string) => {
    if (confirm('আপনি কি নিশ্চিতভাবে এই গ্রাহককে মুছে ফেলতে চান?')) {
      const res = await deleteCustomer(uid);
      if (res.success) {
        triggerSuccessBanner();
      }
    }
  };

  const filteredOrdersList = orders.filter(o => {
    if (orderFilter === 'all') return true;
    return o.status === orderFilter;
  });

  // ------------------------------------------
  // Anonymous: Secure Admin Login Gate
  // ------------------------------------------
  if (!isAdminLoggedIn) {
    return (
      <div className="bg-black text-white min-h-[80vh] flex items-center justify-center font-sans py-12">
        <div className="max-w-md w-full px-4">
          <div className="bg-gradient-to-br from-neutral-900 to-zinc-950 border-2 border-yellow-500/10 rounded-3xl p-8 shadow-2xl relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/5 rounded-full blur-2xl -z-10" />
            
            <div className="text-center mb-8">
              <span className="bg-yellow-500/10 text-yellow-500 text-[10px] font-black px-3 py-1 rounded-full border border-yellow-500/20 uppercase tracking-widest">
                অ্যাডমিন লগইন পোর্টাল
              </span>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-white mt-3">{website.websiteName}</h2>
              <p className="text-xs text-gray-500 mt-1">শুধুমাত্র ভেরিফাইড অ্যাডমিনিস্ট্রেটরদের অ্যাক্সেসের জন্য সুরক্ষিত।</p>
            </div>

            {loginError && (
              <div className="bg-red-600/10 text-red-500 border border-red-600/20 p-3 rounded-xl text-xs text-center mb-5 animate-pulse">
                ✕ {loginError}
              </div>
            )}

            <form onSubmit={handleAdminLogin} className="space-y-4 text-xs">
              <div>
                <label className="text-gray-400 block mb-1">অ্যাডমিন ইমেইল:</label>
                <input
                  type="email"
                  required
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  placeholder="rashedislamvk11@gmail.com"
                  className="w-full bg-black border border-zinc-800 focus:outline-none focus:border-yellow-500/50 rounded-xl py-3 px-4 text-white"
                />
              </div>
              <div>
                <label className="text-gray-400 block mb-1">অ্যাডমিন পাসওয়ার্ড:</label>
                <input
                  type="password"
                  required
                  value={adminPass}
                  onChange={(e) => setAdminPass(e.target.value)}
                  placeholder="Rashed@700"
                  className="w-full bg-black border border-zinc-800 focus:outline-none focus:border-yellow-500/50 rounded-xl py-3 px-4 text-white"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-yellow-600 to-yellow-400 text-black font-extrabold py-3.5 rounded-xl cursor-pointer hover:from-yellow-500 hover:to-yellow-300 transition-all uppercase tracking-wider"
              >
                ড্যাশবোর্ডে প্রবেশ করুন
              </button>
            </form>

            <div className="text-[10px] text-gray-600 text-center mt-6">
              নিরাপত্তা নোটিশ: কোনো অননুমোদিত অ্যাক্সেস প্রচেষ্টা লক এবং রিপোর্ট করা হবে।
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ------------------------------------------
  // MANDATORY Security Check: Change Default Password Required on first use
  // ------------------------------------------
  if (forcePassChange || adminNeedsPasswordChange) {
    return (
      <div className="bg-black text-white min-h-[85vh] flex items-center justify-center font-sans py-12">
        <div className="max-w-md w-full px-4">
          <div className="bg-zinc-950 border-2 border-red-500/30 rounded-3xl p-8 shadow-2xl space-y-6">
            <div className="text-center">
              <ShieldAlert className="h-12 w-12 text-red-500 mx-auto mb-3 animate-bounce" />
              <h3 className="text-lg font-bold text-red-500">নিরাপত্তা সতর্কতা: পাসওয়ার্ড পরিবর্তন আবশ্যিক!</h3>
              <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">
                আপনি বর্তমানে সিস্টেমের ডিফল্ট এডমিনিস্ট্রেটর পাসওয়ার্ড (<span className="text-yellow-500 font-mono">Rashed@700</span>) ব্যবহার করছেন। প্রথম সফল লগইনে আপনার সুরক্ষার জন্য একটি নতুন শক্তিশালী কাস্টম পাসওয়ার্ড সেট করা আবশ্যিক।
              </p>
            </div>

            <form onSubmit={handleForcePasswordChange} className="space-y-4 text-xs">
              <div>
                <label className="text-gray-400 block mb-1">আপনার নতুন শক্তিশালী পাসওয়ার্ড:</label>
                <input
                  type="password"
                  required
                  value={newAdminPassInput}
                  onChange={(e) => setNewAdminPassInput(e.target.value)}
                  placeholder="নতুন পাসওয়ার্ড দিন..."
                  className="w-full bg-black border border-zinc-800 focus:outline-none focus:border-red-500/50 rounded-xl py-3 px-4 text-white"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-500 text-white font-extrabold py-3.5 rounded-xl cursor-pointer transition-all"
              >
                পাসওয়ার্ড পরিবর্তন সম্পন্ন করুন
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // ------------------------------------------
  // Authed Control Tower UI
  // ------------------------------------------
  return (
    <div id="admin-control-tower" className="bg-black text-white min-h-screen font-sans pb-16">
      
      {/* Upper Navigation Row */}
      <div className="bg-zinc-950 border-b border-yellow-500/10 py-4 px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-serif text-lg font-bold text-yellow-400 flex items-center gap-2">
            ♛ {website.websiteName} অ্যাডমিন প্যানেল (বাংলা)
          </h2>
          <p className="text-[10px] text-gray-500">সম্পূর্ণ স্টোর অটোমেশন, অর্ডার ও ক্যাটালগ কন্ট্রোল হাব</p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={logoutAdmin}
            className="bg-zinc-900 hover:bg-red-600/10 text-gray-400 hover:text-red-500 border border-zinc-850 hover:border-red-500/20 text-[10px] font-bold py-2 px-4 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Key className="h-3.5 w-3.5" />
            অ্যাডমিন লগআউট
          </button>
        </div>
      </div>

      {/* Success Notification Banner */}
      {saveSuccessMsg && (
        <div className="bg-green-700/10 text-green-400 border-y border-green-700/20 text-xs py-3 text-center font-bold animate-pulse">
          ✔ {saveSuccessMsg}
        </div>
      )}

      {/* Real-time Floating Order Alert Banner */}
      {orderAlert && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm w-full bg-zinc-950/95 backdrop-blur border border-yellow-500/80 rounded-2xl shadow-2xl p-4 text-xs font-semibold text-white animate-pulse">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              <span className="text-yellow-400 font-bold font-serif text-sm">নতুন অর্ডার রিসিভ হয়েছে! 🔔</span>
            </div>
            <button onClick={() => setOrderAlert(null)} className="text-gray-400 hover:text-white cursor-pointer">
              <XCircle className="h-4.5 w-4.5" />
            </button>
          </div>
          <div className="space-y-1 mt-1">
            <p className="text-gray-400">অর্ডার ID: <span className="font-mono text-gray-200 font-bold">{orderAlert.id}</span></p>
            <p className="text-gray-400">গ্রাহকের নাম: <span className="text-gray-200 font-bold">{orderAlert.customerName}</span></p>
            <p className="text-gray-400">মোবাইল: <span className="font-mono text-gray-200">{orderAlert.customerPhone}</span></p>
            <p className="text-gray-400">মোট বিল: <span className="text-yellow-400 font-black text-sm">{formatPrice(orderAlert.total)}</span></p>
          </div>
          <div className="mt-3.5">
            <button
              onClick={() => {
                setActiveMenu('orders');
                setOrderFilter('all');
                setOrderAlert(null);
              }}
              className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-extrabold py-2 px-3 rounded-xl text-center cursor-pointer transition-all"
            >
              অর্ডারটি ড্যাশবোর্ডে দেখুন ➔
            </button>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Vertical Menu Rail (3 Columns) */}
          <div className="lg:col-span-3 bg-zinc-950/60 border border-zinc-900 rounded-2xl p-4 space-y-1.5 text-xs font-semibold">
            <p className="text-[10px] text-yellow-500 uppercase tracking-widest mb-3.5 border-b border-zinc-850 pb-2">নিয়ন্ত্রণ মেনুসমূহ</p>
            {[
              { key: 'stats', label: 'মোট বিক্রয় ও ড্যাশবোর্ড', icon: TrendingUp },
              { key: 'products', label: 'পণ্য ক্যাটালগ ও স্টক', icon: ShoppingBag },
              { key: 'categories', label: 'ক্যাটাগরি কাস্টমাইজেশন', icon: FolderOpen },
              { key: 'customers', label: 'গ্রাহক তালিকা ও বিবরণ', icon: Users },
              { key: 'orders', label: 'অর্ডার তালিকা ও ট্র্যাকিং', icon: CalendarDays },
              { key: 'chats', label: 'গ্রাহক লাইভ চ্যাট সাপোর্ট', icon: MessageSquare },
              { key: 'banners', label: 'ব্যানার ও স্লাইডার সেটিং', icon: Image },
              { key: 'marketing', label: 'কুপন ও এসইও মার্কেটিং', icon: Megaphone },
              { key: 'payments', label: 'পেমেন্ট গেটওয়ে সেটিংস', icon: CircleDollarSign },
              { key: 'delivery', label: 'ডেলিভারি চার্জ ও কুরিয়ার', icon: Truck },
              { key: 'settings', label: 'সাধারণ ওয়েবসাইট সেটিংস', icon: Settings }
            ].map((menu) => {
              const Icon = menu.icon;
              return (
                <button
                  key={menu.key}
                  onClick={() => setActiveMenu(menu.key as any)}
                  className={`w-full flex items-center gap-2.5 py-3 px-4 rounded-xl transition-all text-left cursor-pointer ${
                    activeMenu === menu.key
                      ? 'bg-gradient-to-r from-yellow-600 to-yellow-500 text-black shadow-lg shadow-yellow-500/5'
                      : 'text-gray-400 hover:text-white hover:bg-zinc-900'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {menu.label}
                </button>
              );
            })}
          </div>

          {/* Right Main Control Panel (9 Columns) */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* ------------------------------------------
                SUB VIEW: STATS (Dashboard Overview)
                ------------------------------------------ */}
            {activeMenu === 'stats' && (
              <div className="space-y-6">
                {/* Visual Widgets Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  
                  {/* Revenue Card */}
                  <div className="bg-gradient-to-br from-zinc-950 to-zinc-900/40 border-t-2 border-t-yellow-500 border-x border-b border-zinc-900/80 p-5 rounded-2xl shadow-xl hover:shadow-yellow-500/5 transition-all">
                    <div className="flex justify-between items-start">
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">মোট অর্জিত আয়</p>
                      <CircleDollarSign className="h-4.5 w-4.5 text-yellow-500" />
                    </div>
                    <h3 className="text-2xl font-black font-mono text-yellow-400 mt-2">{formatPrice(totalRevenue)}</h3>
                    <div className="flex items-center gap-1.5 text-[9px] text-green-400 mt-2">
                      <span className="bg-green-500/10 px-1.5 py-0.5 rounded font-bold">↑ ৯.৪%</span>
                      <span className="text-gray-500">গত সপ্তাহ থেকে বৃদ্ধি</span>
                    </div>
                  </div>

                  {/* Delivered Sales Card */}
                  <div className="bg-gradient-to-br from-zinc-950 to-zinc-900/40 border-t-2 border-t-green-500 border-x border-b border-zinc-900/80 p-5 rounded-2xl shadow-xl hover:shadow-green-500/5 transition-all">
                    <div className="flex justify-between items-start">
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">মোট বিক্রিত পণ্য</p>
                      <ShoppingBag className="h-4.5 w-4.5 text-green-500" />
                    </div>
                    <h3 className="text-2xl font-black font-mono text-white mt-2">{toBanglaNum(totalSalesCount)} টি</h3>
                    <div className="flex items-center gap-1.5 text-[9px] text-green-400 mt-2">
                      <span className="bg-green-500/10 px-1.5 py-0.5 rounded font-bold">✓ সফল</span>
                      <span className="text-gray-500">ডেলিভারড পণ্য সংখ্যা</span>
                    </div>
                  </div>

                  {/* Customer Base Card */}
                  <div className="bg-gradient-to-br from-zinc-950 to-zinc-900/40 border-t-2 border-t-blue-500 border-x border-b border-zinc-900/80 p-5 rounded-2xl shadow-xl hover:shadow-blue-500/5 transition-all">
                    <div className="flex justify-between items-start">
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">রেজিস্টার্ড কাস্টমার</p>
                      <Users className="h-4.5 w-4.5 text-blue-500" />
                    </div>
                    <h3 className="text-2xl font-black font-mono text-white mt-2">{toBanglaNum(Math.max(12, customers.length))} জন</h3>
                    <div className="flex items-center gap-1.5 text-[9px] text-blue-400 mt-2">
                      <span className="bg-blue-500/10 px-1.5 py-0.5 rounded font-bold">+ {toBanglaNum(2)} আজ</span>
                      <span className="text-gray-500">সক্রিয় কাস্টমার বেস</span>
                    </div>
                  </div>

                  {/* Visitors Live Card */}
                  <div className="bg-gradient-to-br from-zinc-950 to-zinc-900/40 border-t-2 border-t-red-500 border-x border-b border-zinc-900/80 p-5 rounded-2xl shadow-xl relative overflow-hidden transition-all">
                    <div className="flex justify-between items-start">
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">লাইভ ভিজিটর সংখ্যা</p>
                      <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                      </span>
                    </div>
                    <h3 className="text-2xl font-black font-mono text-red-500 mt-2 animate-pulse">{toBanglaNum(visitorsCount)} জন</h3>
                    <div className="flex items-center gap-1.5 text-[9px] text-gray-500 mt-2">
                      <span>রিয়েল-টাইম ট্রাফিক মনিটর সক্রিয়</span>
                    </div>
                  </div>

                </div>

                {/* Sub-stats for orders */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                  
                  <div className="bg-zinc-950/40 p-4 rounded-xl text-center border border-zinc-900/80 relative">
                    <span className="absolute top-2 left-2 w-1.5 h-1.5 rounded-full bg-yellow-500" />
                    <p className="text-gray-500 text-[10px] font-bold uppercase">অপেক্ষমাণ অর্ডার</p>
                    <p className="text-xl font-black text-yellow-500 mt-1 font-mono">{toBanglaNum(pendingOrders.length)} টি</p>
                  </div>

                  <div className="bg-zinc-950/40 p-4 rounded-xl text-center border border-zinc-900/80 relative">
                    <span className="absolute top-2 left-2 w-1.5 h-1.5 rounded-full bg-blue-500" />
                    <p className="text-gray-500 text-[10px] font-bold uppercase">প্রসেসিং অর্ডার</p>
                    <p className="text-xl font-black text-blue-400 mt-1 font-mono">{toBanglaNum(processingOrders.length)} টি</p>
                  </div>

                  <div className="bg-zinc-950/40 p-4 rounded-xl text-center border border-zinc-900/80 relative">
                    <span className="absolute top-2 left-2 w-1.5 h-1.5 rounded-full bg-green-500" />
                    <p className="text-gray-500 text-[10px] font-bold uppercase">ডেলিভারড অর্ডার</p>
                    <p className="text-xl font-black text-green-400 mt-1 font-mono">{toBanglaNum(deliveredOrders.length)} টি</p>
                  </div>

                  <div className="bg-zinc-950/40 p-4 rounded-xl text-center border border-zinc-900/80 relative">
                    <span className="absolute top-2 left-2 w-1.5 h-1.5 rounded-full bg-red-500" />
                    <p className="text-gray-500 text-[10px] font-bold uppercase">বাতিল অর্ডার</p>
                    <p className="text-xl font-black text-red-500 mt-1 font-mono">{toBanglaNum(cancelledOrders.length)} টি</p>
                  </div>

                </div>

                {/* Popular Products telemetry display */}
                <div className="bg-zinc-950/60 border border-zinc-900 p-6 rounded-2xl shadow-xl">
                  <div className="flex justify-between items-center mb-4 border-b border-zinc-900 pb-2">
                    <h3 className="text-xs font-bold text-gray-200 uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="h-4.5 w-4.5 text-yellow-500" />
                      জনপ্রিয় পণ্য ও ক্যাটালগ পারফরম্যান্স
                    </h3>
                    <span className="text-[10px] text-gray-500 font-mono">শীর্ষ ৩ টি ক্যাটালগ</span>
                  </div>
                  <div className="space-y-3.5 text-xs">
                    {products.slice(0, 3).map((p) => (
                      <div key={p.id} className="flex justify-between items-center bg-black/40 border border-zinc-900/60 hover:border-yellow-500/10 p-4 rounded-xl transition-colors">
                        <div className="flex items-center gap-3">
                          <img src={p.images[0]} alt="" referrerPolicy="no-referrer" className="w-9 h-11 object-cover rounded border border-zinc-800" />
                          <div>
                            <p className="font-bold text-white text-sm">{p.name}</p>
                            <p className="text-[10px] text-gray-500 mt-1">ক্যাটাগরি: {p.category} | অবশিষ্ট স্টক: <span className="font-mono text-yellow-500 font-semibold">{toBanglaNum(p.stock)} টি</span></p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="font-mono text-yellow-500 font-bold bg-yellow-500/10 px-2.5 py-1 rounded-full text-[10px]">★ {toBanglaNum(p.rating)}/৫.০</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ------------------------------------------
                SUB VIEW: CATEGORIES (Add/Edit/Delete Categories)
                ------------------------------------------ */}
            {activeMenu === 'categories' && (
              <div className="space-y-6">
                <div className="flex flex-wrap justify-between items-center gap-4 border-b border-zinc-900 pb-4">
                  <h3 className="text-base font-serif font-bold text-yellow-400">ক্যাটাগরি কাস্টমাইজেশন ({toBanglaNum(categories.length)} টি ক্যাটাগরি)</h3>
                  <button
                    onClick={() => { setEditingCategory(null); setCatName(''); setCatSlug(''); setCatImage(''); setIsCategoryModalOpen(true); }}
                    className="bg-yellow-500 hover:bg-yellow-400 text-black text-xs font-bold py-2.5 px-4 rounded-xl flex items-center gap-1.5 cursor-pointer"
                  >
                    <PlusCircle className="h-4.5 w-4.5" />
                    নতুন ক্যাটাগরি যোগ করুন
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {categories.map((cat) => (
                    <div key={cat.id} className="bg-zinc-950/60 border border-zinc-900 p-4 rounded-2xl flex flex-col justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <img src={cat.image || 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=300'} alt="" referrerPolicy="no-referrer" className="w-12 h-12 object-cover rounded-xl border border-zinc-800 shrink-0" />
                        <div className="text-xs min-w-0">
                          <p className="font-bold text-white truncate">{cat.name}</p>
                          <p className="text-[10px] text-gray-500 font-mono truncate">/{cat.slug}</p>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 justify-end border-t border-zinc-900 pt-3">
                        <button
                          onClick={() => handleEditCategoryClick(cat)}
                          className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-gray-300 py-1.5 px-3 rounded-lg text-[10px] flex items-center gap-1 cursor-pointer"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                          সম্পাদনা
                        </button>
                        <button
                          onClick={() => handleDeleteCategoryClick(cat.id)}
                          className="bg-red-950/40 hover:bg-red-900/40 border border-red-900/30 text-red-400 py-1.5 px-3 rounded-lg text-[10px] flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          মুছুন
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ------------------------------------------
                SUB VIEW: CUSTOMERS (Add/Edit/Delete Customers)
                ------------------------------------------ */}
            {activeMenu === 'customers' && (
              <div className="space-y-6">
                <div className="flex flex-wrap justify-between items-center gap-4 border-b border-zinc-900 pb-4">
                  <h3 className="text-base font-serif font-bold text-yellow-400">গ্রাহক তালিকা ও বিবরণ ({toBanglaNum(customers.length)} জন গ্রাহক)</h3>
                  <button
                    onClick={() => { setEditingCustomer(null); setCustName(''); setCustEmail(''); setCustPhone(''); setCustAddress(''); setCustDistrict(''); setIsCustomerModalOpen(true); }}
                    className="bg-yellow-500 hover:bg-yellow-400 text-black text-xs font-bold py-2.5 px-4 rounded-xl flex items-center gap-1.5 cursor-pointer"
                  >
                    <PlusCircle className="h-4.5 w-4.5" />
                    নতুন গ্রাহক যুক্ত করুন
                  </button>
                </div>

                <div className="space-y-3.5 text-xs">
                  {customers.map((cust) => (
                    <div key={cust.id} className="bg-zinc-950/60 border border-zinc-900 p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4">
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-white text-sm">{cust.name}</p>
                          <span className="text-[9px] bg-yellow-500/10 text-yellow-500 px-2 py-0.5 rounded-full font-mono">{cust.id}</span>
                        </div>
                        <p className="text-gray-400">ইমেইল: <span className="text-gray-200 font-semibold">{cust.email}</span></p>
                        <p className="text-gray-400">মোবাইল: <span className="text-gray-200 font-mono">{cust.phone}</span></p>
                        {(cust.savedAddress || cust.district) && (
                          <p className="text-gray-500 text-[11px]">ঠিকানা: {cust.savedAddress} ({cust.district})</p>
                        )}
                      </div>
                      
                      <div className="flex gap-2 shrink-0">
                        <button
                          onClick={() => handleEditCustomerClick(cust)}
                          className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-gray-300 py-1.5 px-3 rounded-lg text-[10px] flex items-center gap-1 cursor-pointer"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                          সম্পাদনা
                        </button>
                        <button
                          onClick={() => handleDeleteCustomerClick(cust.id)}
                          className="bg-red-950/40 hover:bg-red-900/40 border border-red-900/30 text-red-400 py-1.5 px-3 rounded-lg text-[10px] flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          মুছুন
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ------------------------------------------
                SUB VIEW: PRODUCTS (Add/Edit/Delete Catalog)
                ------------------------------------------ */}
            {activeMenu === 'products' && (
              <div className="space-y-6">
                
                {/* Upper Controls */}
                <div className="flex flex-wrap justify-between items-center gap-4 border-b border-zinc-900 pb-4">
                  <h3 className="text-base font-serif font-bold text-yellow-400">ফ্যাশন ক্যাটালগ ({toBanglaNum(products.length)} টি পণ্য)</h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setEditingProduct(null); clearProductForm(); setIsProductModalOpen(true); }}
                      className="bg-yellow-500 hover:bg-yellow-400 text-black text-xs font-bold py-2.5 px-4 rounded-xl flex items-center gap-1.5 cursor-pointer"
                    >
                      <PlusCircle className="h-4.5 w-4.5" />
                      নতুন পণ্য যোগ করুন
                    </button>
                  </div>
                </div>

                {/* Products Grid list */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {products.map((p) => (
                    <div key={p.id} className="bg-zinc-950/60 border border-zinc-900 p-4 rounded-2xl flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <img src={p.images[0]} alt="" referrerPolicy="no-referrer" className="w-12 h-16 object-cover object-top rounded border border-zinc-800" />
                        <div className="text-xs">
                          <p className="font-bold text-white line-clamp-1">{p.name}</p>
                          <p className="text-[10px] text-yellow-500 font-bold mt-0.5">{formatPrice(p.discountPrice || p.price)}</p>
                          <p className="text-[10px] text-gray-500">ক্যাটাগরি: {p.category} | স্টক: {toBanglaNum(p.stock)}</p>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 shrink-0">
                        <button
                          onClick={() => handleEditClick(p)}
                          className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-gray-300 p-2 rounded-lg cursor-pointer"
                          title="সম্পাদনা"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => deleteProduct(p.id)}
                          className="bg-zinc-900 hover:bg-red-600/10 border border-zinc-800 hover:border-red-500/20 text-red-500 p-2 rounded-lg cursor-pointer"
                          title="মুছে ফেলুন"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bulk Import Box */}
                <div className="bg-zinc-950/60 border border-zinc-900 p-6 rounded-2xl">
                  <h3 className="text-sm font-bold text-gray-200 border-b border-zinc-850 pb-2 mb-4">বাল্ক পণ্য ইমপোর্ট ও এক্সপোর্ট (Bulk Tool)</h3>
                  
                  {bulkStatus.show && (
                    <div className={`p-3 text-xs rounded-xl border text-center mb-4 ${
                      bulkStatus.success ? 'bg-green-700/10 text-green-400 border-green-700/20' : 'bg-red-600/10 text-red-500 border-red-600/20'
                    }`}>
                      {bulkStatus.text}
                    </div>
                  )}

                  <form onSubmit={handleBulkImportSubmit} className="space-y-4 text-xs">
                    <div>
                      <label className="text-gray-400 block mb-1.5">JSON বয়ান (পোস্ট ডাটা):</label>
                      <textarea
                        rows={5}
                        value={bulkJson}
                        onChange={(e) => setBulkJson(e.target.value)}
                        placeholder='[{"name": "লাক্সারি কুর্তি", "price": 2800, "category": "থ্রি-পিস"}]...'
                        className="w-full bg-black border border-zinc-850 focus:outline-none focus:border-yellow-500/50 rounded-xl py-2.5 px-3.5 text-white font-mono placeholder:text-gray-700"
                      />
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        type="submit"
                        className="bg-zinc-900 hover:bg-yellow-500 hover:text-black border border-yellow-500/20 hover:border-yellow-500 text-gray-200 font-bold py-2.5 px-6 rounded-xl cursor-pointer transition-all"
                      >
                        বাল্ক পণ্য ইমপোর্ট করুন
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setBulkJson(JSON.stringify(products, null, 2));
                          setBulkStatus({ show: true, success: true, text: 'সফলভাবে আপনার ক্যাটালগের ব্যাকআপ JSON জেনারেট হয়েছে! নিচে কপি করুন।' });
                        }}
                        className="bg-zinc-900 hover:bg-yellow-500 hover:text-black border border-yellow-500/20 hover:border-yellow-500 text-gray-200 font-bold py-2.5 px-6 rounded-xl cursor-pointer transition-all"
                      >
                        ডাটা এক্সপোর্ট (JSON Backup)
                      </button>
                    </div>
                  </form>
                </div>

                {/* Product Form Modal Popup */}
                {isProductModalOpen && (
                  <div className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 z-55 overflow-y-auto">
                    <div className="bg-zinc-900 border border-yellow-500/30 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-up">
                      
                      <div className="bg-gradient-to-r from-zinc-950 to-neutral-900 p-4 border-b border-yellow-500/20 flex justify-between items-center">
                        <h4 className="text-yellow-400 font-serif font-bold text-sm sm:text-base">
                          {editingProduct ? 'পণ্য তথ্য সংশোধন করুন' : 'নতুন এক্সক্লুসিভ পণ্য যোগ করুন'}
                        </h4>
                        <button 
                          onClick={() => setIsProductModalOpen(false)}
                          className="text-gray-400 hover:text-white font-bold cursor-pointer p-1"
                        >
                          ✕
                        </button>
                      </div>

                      <form onSubmit={handleProductSubmit} className="p-6 space-y-4 text-xs text-left">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="text-gray-400 block mb-1">পণ্যের নাম:</label>
                            <input
                              type="text"
                              required
                              value={prodName}
                              onChange={(e) => setProdName(e.target.value)}
                              placeholder="যেমন: রয়্যাল আবায়া..."
                              className="w-full bg-black border border-zinc-800 focus:outline-none focus:border-yellow-500/50 rounded-xl py-2 px-3 text-white"
                            />
                          </div>
                          <div>
                            <label className="text-gray-400 block mb-1">ক্যাটাগরি:</label>
                            <select
                              value={prodCategory}
                              onChange={(e) => setProdCategory(e.target.value)}
                              className="w-full bg-black border border-zinc-800 focus:outline-none focus:border-yellow-500/50 rounded-xl py-2 px-3 text-white cursor-pointer"
                            >
                              {[
                                'প্রিমিয়াম আবায়া', 'থ্রি-পিস', 'পাকিস্তানি ড্রেস', 
                                'লাক্সারি গাউন', 'পার্টি ওয়্যার', 'ইসলামিক ড্রেস', 'হিজাব কালেকশন', 'প্রিমিয়াম এক্সেসরিজ'
                              ].map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label className="text-gray-400 block mb-1">নিয়মিত মূল্য (৳):</label>
                            <input
                              type="number"
                              required
                              value={prodPrice}
                              onChange={(e) => setProdPrice(Number(e.target.value))}
                              className="w-full bg-black border border-zinc-800 focus:outline-none focus:border-yellow-500/50 rounded-xl py-2 px-3 text-white font-mono"
                            />
                          </div>
                          <div>
                            <label className="text-gray-400 block mb-1">ডিসকাউন্ট অফার মূল্য (৳ - ঐচ্ছিক):</label>
                            <input
                              type="number"
                              value={prodDiscount || ''}
                              onChange={(e) => setProdDiscount(e.target.value ? Number(e.target.value) : undefined)}
                              className="w-full bg-black border border-zinc-800 focus:outline-none focus:border-yellow-500/50 rounded-xl py-2 px-3 text-white font-mono"
                            />
                          </div>
                          <div>
                            <label className="text-gray-400 block mb-1">স্টক পরিমাণ:</label>
                            <input
                              type="number"
                              required
                              value={prodStock}
                              onChange={(e) => setProdStock(Number(e.target.value))}
                              className="w-full bg-black border border-zinc-800 focus:outline-none focus:border-yellow-500/50 rounded-xl py-2 px-3 text-white font-mono"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-gray-400 block mb-1">ছবি সমূহের লিংক (কমা দিয়ে আলাদা করুন):</label>
                          <textarea
                            rows={2}
                            required
                            value={prodImages}
                            onChange={(e) => setProdImages(e.target.value)}
                            placeholder="https://unsplash.com/..., https://unsplash.com/..."
                            className="w-full bg-black border border-zinc-800 focus:outline-none focus:border-yellow-500/50 rounded-xl py-2 px-3 text-white"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="text-gray-400 block mb-1">ভিডিও লিংক (ঐচ্ছিক):</label>
                            <input
                              type="text"
                              value={prodVideo}
                              onChange={(e) => setProdVideo(e.target.value)}
                              placeholder="MP4 ভিডিও লিংক..."
                              className="w-full bg-black border border-zinc-800 focus:outline-none focus:border-yellow-500/50 rounded-xl py-2 px-3 text-white"
                            />
                          </div>
                          <div>
                            <label className="text-gray-400 block mb-1">সাইজসমূহ (কমা দিয়ে আলাদা করুন):</label>
                            <input
                              type="text"
                              value={prodSizes}
                              onChange={(e) => setProdSizes(e.target.value)}
                              placeholder="S, M, L, XL"
                              className="w-full bg-black border border-zinc-800 focus:outline-none focus:border-yellow-500/50 rounded-xl py-2 px-3 text-white font-bold"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="text-gray-400 block mb-1">রং সমূহের নাম (কমা দিয়ে আলাদা করুন):</label>
                            <input
                              type="text"
                              value={prodColors}
                              onChange={(e) => setProdColors(e.target.value)}
                              placeholder="রয়্যাল ব্ল্যাক, নেভি ব্লু"
                              className="w-full bg-black border border-zinc-800 focus:outline-none focus:border-yellow-500/50 rounded-xl py-2 px-3 text-white font-bold"
                            />
                          </div>
                          <div className="flex items-center gap-4 pt-5">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input type="checkbox" checked={prodNew} onChange={(e) => setProdNew(e.target.checked)} className="accent-yellow-500 h-4 w-4" />
                              নতুন আগমন
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input type="checkbox" checked={prodBest} onChange={(e) => setProdBest(e.target.checked)} className="accent-yellow-500 h-4 w-4" />
                              সেরা বিক্রেতা
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input type="checkbox" checked={prodExclusive} onChange={(e) => setProdExclusive(e.target.checked)} className="accent-yellow-500 h-4 w-4" />
                              এক্সক্লুসিভ
                            </label>
                          </div>
                        </div>

                        <div>
                          <label className="text-gray-400 block mb-1">পণ্য বর্ণনা:</label>
                          <textarea
                            rows={3}
                            value={prodDescription}
                            onChange={(e) => setProdDescription(e.target.value)}
                            placeholder="পণ্যের নান্দনিক বিবরণ লিখুন..."
                            className="w-full bg-black border border-zinc-800 focus:outline-none focus:border-yellow-500/50 rounded-xl py-2 px-3 text-white"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="text-gray-400 block mb-1">ফেব্রিক ডিটেইলস:</label>
                            <input
                              type="text"
                              value={prodFabric}
                              onChange={(e) => setProdFabric(e.target.value)}
                              className="w-full bg-black border border-zinc-800 focus:outline-none focus:border-yellow-500/50 rounded-xl py-2 px-3 text-white"
                            />
                          </div>
                          <div>
                            <label className="text-gray-400 block mb-1">যত্ন ও ইস্ত্রি নিয়ম:</label>
                            <input
                              type="text"
                              value={prodCare}
                              onChange={(e) => setProdCare(e.target.value)}
                              className="w-full bg-black border border-zinc-800 focus:outline-none focus:border-yellow-500/50 rounded-xl py-2 px-3 text-white"
                            />
                          </div>
                        </div>

                        <div className="flex justify-end gap-3 pt-4 border-t border-zinc-850">
                          <button
                            type="button"
                            onClick={() => setIsProductModalOpen(false)}
                            className="bg-zinc-800 hover:bg-zinc-700 text-gray-300 py-2 px-5 rounded-lg cursor-pointer"
                          >
                            বাতিল করুন
                          </button>
                          <button
                            type="submit"
                            className="bg-yellow-500 hover:bg-yellow-400 text-black font-extrabold py-2 px-7 rounded-lg cursor-pointer"
                          >
                            সংরক্ষণ করুন
                          </button>
                        </div>
                      </form>

                    </div>
                  </div>
                )}

              </div>
            )}

            {/* ------------------------------------------
                SUB VIEW: ORDERS (Pipeline Management)
                ------------------------------------------ */}
            {activeMenu === 'orders' && (
              <div className="space-y-6">
                <div className="flex flex-wrap justify-between items-center gap-4 border-b border-zinc-900 pb-4">
                  <h3 className="text-base font-serif font-bold text-yellow-400">সকল কাস্টমার অর্ডার তালিকা ({toBanglaNum(orders.length)})</h3>
                  
                  {/* Filter tabs */}
                  <div className="flex gap-1.5 text-xs font-semibold">
                    {[
                      { key: 'all', label: 'সকল' },
                      { key: 'pending', label: 'পেন্ডিং' },
                      { key: 'processing', label: 'প্রসেসিং' },
                      { key: 'delivered', label: 'ডেলিভারড' },
                      { key: 'cancelled', label: 'বাতিল' }
                    ].map(f => (
                      <button
                        key={f.key}
                        onClick={() => setOrderFilter(f.key as any)}
                        className={`py-1.5 px-3 rounded-lg transition-colors cursor-pointer ${
                          orderFilter === f.key ? 'bg-yellow-500 text-black' : 'bg-zinc-900 text-gray-400 hover:text-white'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredOrdersList.length === 0 ? (
                  <p className="text-center text-xs text-gray-500 py-12">এই ক্যাটাগরিতে কোনো অর্ডার পাওয়া যায়নি।</p>
                ) : (
                  <div className="space-y-4">
                    {filteredOrdersList.map((order) => (
                      <div key={order.id} className="bg-zinc-950/80 border border-zinc-900 hover:border-yellow-500/20 p-6 rounded-2xl text-xs space-y-5 transition-all shadow-xl">
                        
                        {/* Header metadata row */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-850 pb-4">
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-bold text-yellow-400 font-mono text-base tracking-wider">অর্ডার আইডি: {order.id}</p>
                              {/* Status badge */}
                              {order.status === 'pending' && (
                                <span className="bg-yellow-500/15 text-yellow-400 border border-yellow-500/30 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">পেন্ডিং (Pending)</span>
                              )}
                              {order.status === 'processing' && (
                                <span className="bg-blue-500/15 text-blue-400 border border-blue-500/30 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">প্রসেসিং (Processing)</span>
                              )}
                              {order.status === 'delivered' && (
                                <span className="bg-green-500/15 text-green-400 border border-green-500/30 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">ডেলিভারড (Delivered)</span>
                              )}
                              {order.status === 'cancelled' && (
                                <span className="bg-red-500/15 text-red-400 border border-red-500/30 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">বাতিল (Cancelled)</span>
                              )}
                            </div>
                            <p className="text-[10px] text-gray-500 mt-1">{order.orderDate}</p>
                          </div>
                          
                          {/* Order Status pipeline select dropdown as secondary choice */}
                          <div className="flex items-center gap-2 bg-black border border-zinc-900 p-1.5 rounded-xl">
                            <span className="text-[10px] text-gray-400 font-medium px-1">ম্যানুয়াল স্ট্যাটাস:</span>
                            <select
                              value={order.status}
                              onChange={(e) => updateOrderStatus(order.id, e.target.value as any)}
                              className="bg-zinc-950 border border-zinc-800 text-[11px] py-1 px-2.5 rounded-lg font-bold text-white cursor-pointer focus:outline-none"
                            >
                              <option value="pending">অপেক্ষমাণ (Pending)</option>
                              <option value="processing">প্রসেসিং (Processing)</option>
                              <option value="delivered">ডেলিভারড (Delivered)</option>
                              <option value="cancelled">বাতিল (Cancelled)</option>
                            </select>
                          </div>
                        </div>

                        {/* Customer & Payment Breakdown */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-black/30 p-4 rounded-xl border border-zinc-900/40">
                          <div>
                            <p className="font-bold text-yellow-500 text-xs border-b border-zinc-900 pb-1.5 mb-2 flex items-center gap-1">
                              <Users className="h-4 w-4 text-yellow-500" />
                              গ্রাহক ও শিপিং ঠিকানা:
                            </p>
                            <p className="text-white font-semibold text-sm">{order.customerName}</p>
                            <p className="text-yellow-400 font-mono font-semibold mt-1">মোবাইল: {order.customerPhone}</p>
                            <p className="text-gray-400 mt-1 leading-relaxed">ঠিকানা: {order.address} ({order.district})</p>
                            <p className="text-gray-500 mt-0.5">ইমেইল: {order.customerEmail}</p>
                          </div>
                          <div>
                            <p className="font-bold text-yellow-500 text-xs border-b border-zinc-900 pb-1.5 mb-2 flex items-center gap-1">
                              <CircleDollarSign className="h-4 w-4 text-yellow-500" />
                              পেমেন্ট ও অর্ডার বিল:
                            </p>
                            <p className="text-white font-medium">
                              পেমেন্ট গেটওয়ে: <span className="text-yellow-400 uppercase font-bold">{order.paymentMethod === 'cod' ? 'ক্যাশ অন ডেলিভারি (COD)' : order.paymentMethod}</span>
                            </p>
                            {order.paymentNumber && <p className="text-gray-400 font-mono mt-0.5">পেমেন্ট মোবাইল নম্বর: {order.paymentNumber}</p>}
                            {order.trxId && <p className="text-gray-400 mt-0.5">ট্যাক্স ট্রানজেকশন ID: <span className="font-mono text-yellow-500 font-bold">{order.trxId}</span></p>}
                            
                            <div className="mt-2 pt-2 border-t border-zinc-900 space-y-1">
                              <div className="flex justify-between text-gray-500 text-[11px]">
                                <span>পণ্য মূল্য (Subtotal):</span>
                                <span>{formatPrice(order.subtotal)}</span>
                              </div>
                              <div className="flex justify-between text-gray-500 text-[11px]">
                                <span>ডেলিভারি চার্জ:</span>
                                <span>{order.deliveryCharge === 0 ? 'ফ্রি' : formatPrice(order.deliveryCharge)}</span>
                              </div>
                              {order.discount > 0 && (
                                <div className="flex justify-between text-red-500 text-[11px]">
                                  <span>ডিসকাউন্ট:</span>
                                  <span>- {formatPrice(order.discount)}</span>
                                </div>
                              )}
                              <div className="flex justify-between text-yellow-400 text-sm font-bold border-t border-zinc-900 pt-1.5">
                                <span>সর্বমোট প্রদেয় বিল:</span>
                                <span className="font-mono">{formatPrice(order.total)}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Order Items List */}
                        <div className="bg-black/40 border border-zinc-900/50 p-4 rounded-xl">
                          <p className="font-bold text-gray-300 mb-2 border-b border-zinc-900 pb-1 flex items-center gap-1">
                            <ShoppingBag className="h-4 w-4 text-yellow-500" />
                            অর্ডারকৃত পণ্যসমূহ:
                          </p>
                          <div className="space-y-2">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="flex justify-between items-center text-xs py-1 hover:bg-zinc-900/20 px-1 rounded transition-colors">
                                <div className="flex items-center gap-2">
                                  <img src={item.image} alt="" className="w-8 h-10 object-cover rounded border border-zinc-800" referrerPolicy="no-referrer" />
                                  <div>
                                    <p className="text-white font-medium line-clamp-1">{item.productName}</p>
                                    <p className="text-[10px] text-gray-500 mt-0.5">সাইজ: {item.selectedSize} | কালার: {item.selectedColor}</p>
                                  </div>
                                </div>
                                <div className="text-right font-mono">
                                  <p className="text-gray-300 font-bold">{toBanglaNum(item.quantity)} টি × {toBanglaNum(item.price)}৳</p>
                                  <p className="text-yellow-500 text-[10px] font-bold">{toBanglaNum(item.price * item.quantity)}৳</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Professional Direct Action Controls */}
                        <div className="bg-zinc-900/30 border border-zinc-850 p-4 rounded-xl flex flex-wrap gap-3 items-center justify-between">
                          <div className="flex flex-wrap gap-2">
                            {order.status === 'pending' && (
                              <button
                                onClick={() => {
                                  updateOrderStatus(order.id, 'processing');
                                  alert(`সফল: অর্ডার ${order.id} কনফার্ম করা হয়েছে এবং প্রসেসিং ধাপে উন্নীত করা হয়েছে!`);
                                }}
                                className="bg-yellow-500 hover:bg-yellow-400 text-black text-xs font-extrabold py-2 px-4 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer shadow-lg shadow-yellow-500/5 active:scale-95"
                              >
                                <CheckCircle2 className="h-4 w-4" />
                                অর্ডার কনফার্ম করুন (Confirm)
                              </button>
                            )}

                            {order.status === 'processing' && (
                              <button
                                onClick={() => {
                                  updateOrderStatus(order.id, 'delivered');
                                  alert(`সফল: অর্ডার ${order.id}-এর ডেলিভারি সফল ঘোষণা করা হয়েছে!`);
                                }}
                                className="bg-green-600 hover:bg-green-500 text-white text-xs font-extrabold py-2 px-4 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer shadow-lg shadow-green-500/5 active:scale-95"
                              >
                                <CheckCircle2 className="h-4 w-4" />
                                ডেলিভারি সম্পন্ন করুন (Mark Delivered)
                              </button>
                            )}

                            {order.status !== 'cancelled' && order.status !== 'delivered' && (
                              <button
                                onClick={() => {
                                  if (confirm(`আপনি কি নিশ্চিতভাবে অর্ডার ${order.id} বাতিল করতে চান?`)) {
                                    updateOrderStatus(order.id, 'cancelled');
                                    alert(`অর্ডার ${order.id} বাতিল করা হয়েছে।`);
                                  }
                                }}
                                className="bg-zinc-800 hover:bg-red-950 hover:text-red-400 text-gray-400 text-xs font-bold py-2 px-3 rounded-lg flex items-center gap-1 transition-all cursor-pointer border border-zinc-700 hover:border-red-500/20 active:scale-95"
                              >
                                <XCircle className="h-4 w-4" />
                                অর্ডার বাতিল করুন (Cancel)
                              </button>
                            )}
                          </div>

                          <div className="flex gap-2">
                            <button
                              onClick={() => printAdminInvoice(order)}
                              className="bg-zinc-900 hover:bg-yellow-500/10 border border-yellow-500/20 hover:border-yellow-500 text-yellow-400 text-xs font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-1.5 cursor-pointer transition-all active:scale-95"
                            >
                              <Image className="h-4 w-4" />
                              চালান প্রিন্ট ও ডাউনলোড (Invoice PDF)
                            </button>
                            <button
                              onClick={() => {
                                if (confirm('আপনি কি নিশ্চিতভাবে এই অর্ডারটি ডিলিট করতে চান? এটি পুনরুদ্ধার করা যাবে না।')) {
                                  deleteOrder(order.id);
                                }
                              }}
                              className="bg-zinc-900 hover:bg-red-600/10 border border-zinc-800 hover:border-red-500/20 text-red-500 hover:text-red-400 text-xs font-bold py-2 px-3 rounded-lg flex items-center gap-1 cursor-pointer transition-all active:scale-95"
                              title="অর্ডার ডাটা ডিলিট"
                            >
                              <Trash2 className="h-4 w-4" />
                              মুছুন
                            </button>
                          </div>
                        </div>

                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ------------------------------------------
                SUB VIEW: CHATS (Live support help desk)
                ------------------------------------------ */}
            {activeMenu === 'chats' && (
              <div className="bg-zinc-950/60 border border-zinc-900 p-6 rounded-2xl space-y-6">
                <div className="border-b border-zinc-850 pb-3">
                  <h3 className="text-sm font-bold text-yellow-500">লাইভ কাস্টমার সাপোর্ট ডেস্ক (Simulated)</h3>
                  <p className="text-[10px] text-gray-500 mt-1">গ্রাহকদের থেকে আসা লাইভ চ্যাটের তালিকা এবং রিয়েল-টাইম উত্তর দেওয়ার ডেক্স</p>
                </div>

                {/* Message logs */}
                <div className="h-64 overflow-y-auto bg-black border border-zinc-900 rounded-xl p-4 space-y-3.5 scrollbar-thin">
                  {chatMessages.map((msg) => {
                    const isAdmin = msg.sender === 'admin';
                    return (
                      <div key={msg.id} className={`flex items-start gap-2 ${isAdmin ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px] shrink-0 ${
                          isAdmin ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' : 'bg-zinc-850 text-gray-400'
                        }`}>
                          {isAdmin ? 'AD' : 'C'}
                        </div>
                        <div className="max-w-[75%]">
                          <p className="text-[9px] text-gray-500 px-1 mb-0.5">{msg.userName}</p>
                          <div className={`p-2 rounded-xl text-xs leading-relaxed ${
                            isAdmin ? 'bg-yellow-500 text-black font-medium' : 'bg-zinc-900 text-gray-200 border border-zinc-850'
                          }`}>
                            {msg.text}
                          </div>
                          <p className="text-[8px] text-gray-600 mt-1 px-1">{msg.timestamp}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Response Input Form */}
                <form onSubmit={handleSendChatReply} className="flex gap-2 text-xs">
                  <input
                    type="text"
                    required
                    value={chatReplyInput}
                    onChange={(e) => setChatReplyInput(e.target.value)}
                    placeholder="গ্রাহকের চ্যাটের উত্তর লিখুন..."
                    className="w-full bg-black border border-zinc-800 focus:outline-none focus:border-yellow-500/50 rounded-xl py-3 px-4 text-white"
                  />
                  <button
                    type="submit"
                    className="bg-yellow-500 hover:bg-yellow-400 text-black font-extrabold px-6 rounded-xl cursor-pointer"
                  >
                    উত্তর পাঠান
                  </button>
                </form>
              </div>
            )}

            {/* ------------------------------------------
                SUB VIEW: BANNERS (Sliders and Promotions)
                ------------------------------------------ */}
            {activeMenu === 'banners' && (
              <div className="bg-zinc-950/60 border border-zinc-900 p-6 rounded-2xl space-y-6">
                <div className="border-b border-zinc-850 pb-3">
                  <h3 className="text-sm font-bold text-yellow-500">ব্যানার ও স্লাইডার সেটিংস</h3>
                  <p className="text-[10px] text-gray-500 mt-1">হোমপেজ স্লাইডার সোর্স, এবং ধামাকা অফার ব্যানার কন্টেন্ট পরিবর্তন করুন</p>
                </div>

                <div className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-gray-400 block mb-1">হিরো ব্যানার প্রধান শিরোনাম:</label>
                      <input
                        type="text"
                        value={localBanners.heroTitle}
                        onChange={(e) => setLocalBanners({ ...localBanners, heroTitle: e.target.value })}
                        className="w-full bg-black border border-zinc-800 py-2.5 px-3.5 rounded-xl text-white"
                      />
                    </div>
                    <div>
                      <label className="text-gray-400 block mb-1">হিরো সাবটাইটেল:</label>
                      <input
                        type="text"
                        value={localBanners.heroSubtitle}
                        onChange={(e) => setLocalBanners({ ...localBanners, heroSubtitle: e.target.value })}
                        className="w-full bg-black border border-zinc-800 py-2.5 px-3.5 rounded-xl text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-gray-400 block mb-1">হিরো ব্যানার বাটন টেক্সট:</label>
                    <input
                      type="text"
                      value={localBanners.heroButtonText}
                      onChange={(e) => setLocalBanners({ ...localBanners, heroButtonText: e.target.value })}
                      className="w-full bg-black border border-zinc-800 py-2.5 px-3.5 rounded-xl text-white"
                    />
                  </div>

                  <div>
                    <label className="text-gray-400 block mb-1">স্লাইডার ইমেজ সোর্স লিংকসমূহ (কমা দিয়ে একাধিক লিংক দিন):</label>
                    <textarea
                      rows={3}
                      value={sliderText}
                      onChange={(e) => setSliderText(e.target.value)}
                      className="w-full bg-black border border-zinc-800 py-2.5 px-3.5 rounded-xl text-white font-mono"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-zinc-900">
                    <div>
                      <label className="text-gray-400 block mb-1">অফার ব্যানার টেক্সট:</label>
                      <input
                        type="text"
                        value={localBanners.offerBannerText}
                        onChange={(e) => setLocalBanners({ ...localBanners, offerBannerText: e.target.value })}
                        className="w-full bg-black border border-zinc-800 py-2.5 px-3.5 rounded-xl text-white"
                      />
                    </div>
                    <div>
                      <label className="text-gray-400 block mb-1">অফার ব্যানার ইমেজ লিংক:</label>
                      <input
                        type="text"
                        value={localBanners.offerBannerImage}
                        onChange={(e) => setLocalBanners({ ...localBanners, offerBannerImage: e.target.value })}
                        className="w-full bg-black border border-zinc-800 py-2.5 px-3.5 rounded-xl text-white font-mono"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-zinc-900 space-y-3">
                    <label className="flex items-center gap-2 cursor-pointer font-bold text-white mb-2">
                      <input 
                        type="checkbox" 
                        checked={localBanners.popupActive} 
                        onChange={(e) => setLocalBanners({ ...localBanners, popupActive: e.target.checked })} 
                        className="accent-yellow-500 h-4 w-4" 
                      />
                      পপআপ ব্যানার অ্যাক্টিভ রাখুন (Popup Active)
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-gray-400 block mb-1">পপআপ ব্যানার শিরোনাম:</label>
                        <input
                          type="text"
                          value={localBanners.popupTitle}
                          onChange={(e) => setLocalBanners({ ...localBanners, popupTitle: e.target.value })}
                          className="w-full bg-black border border-zinc-800 py-2.5 px-3.5 rounded-xl text-white"
                        />
                      </div>
                      <div>
                        <label className="text-gray-400 block mb-1">পপআপ ব্যানার ইমেজ লিংক:</label>
                        <input
                          type="text"
                          value={localBanners.popupImage}
                          onChange={(e) => setLocalBanners({ ...localBanners, popupImage: e.target.value })}
                          className="w-full bg-black border border-zinc-800 py-2.5 px-3.5 rounded-xl text-white font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-gray-400 block mb-1">পপআপ ব্যানার বিস্তারিত টেক্সট:</label>
                      <textarea
                        rows={2}
                        value={localBanners.popupText}
                        onChange={(e) => setLocalBanners({ ...localBanners, popupText: e.target.value })}
                        className="w-full bg-black border border-zinc-800 py-2.5 px-3.5 rounded-xl text-white"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleSaveBanners}
                    className="w-full bg-gradient-to-r from-yellow-600 to-yellow-400 text-black font-extrabold py-3 rounded-xl cursor-pointer"
                  >
                    ব্যানার পরিবর্তন সংরক্ষণ করুন
                  </button>

                </div>
              </div>
            )}

            {/* ------------------------------------------
                SUB VIEW: MARKETING (Coupons & Tracking)
                ------------------------------------------ */}
            {activeMenu === 'marketing' && (
              <div className="space-y-6">
                
                {/* Coupon Creator */}
                <div className="bg-zinc-950/60 border border-zinc-900 p-6 rounded-2xl">
                  <h3 className="text-sm font-bold text-yellow-500 border-b border-zinc-850 pb-2 mb-4">ডিসকাউন্ট কুপন কোড তৈরি করুন</h3>
                  
                  <form onSubmit={handleCreateCoupon} className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs items-end">
                    <div>
                      <label className="text-gray-400 block mb-1">কুপন কোড (ইংরেজিতে):</label>
                      <input
                        type="text"
                        required
                        value={newCouponCode}
                        onChange={(e) => setNewCouponCode(e.target.value)}
                        placeholder="EID2026..."
                        className="w-full bg-black border border-zinc-800 py-2 px-3 rounded-xl uppercase font-bold text-white"
                      />
                    </div>
                    <div>
                      <label className="text-gray-400 block mb-1">ডিসকাউন্ট পরিমাণ:</label>
                      <input
                        type="number"
                        required
                        value={newCouponAmount}
                        onChange={(e) => setNewCouponAmount(Number(e.target.value))}
                        className="w-full bg-black border border-zinc-800 py-2 px-3 rounded-xl text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-gray-400 block mb-1">ডিসকাউন্ট টাইপ:</label>
                      <select
                        value={newCouponType}
                        onChange={(e) => setNewCouponType(e.target.value as any)}
                        className="w-full bg-black border border-zinc-800 py-2 px-3 rounded-xl text-white cursor-pointer"
                      >
                        <option value="flat">টাকা ফ্ল্যাট ছাড় (Flat ৳)</option>
                        <option value="percentage">শতকরা ছাড় (Percentage %)</option>
                      </select>
                    </div>
                    <button
                      type="submit"
                      className="bg-yellow-500 hover:bg-yellow-400 text-black font-extrabold py-2 px-4 rounded-xl cursor-pointer shrink-0"
                    >
                      কুপন যুক্ত করুন
                    </button>
                  </form>

                  {/* Coupon List */}
                  <div className="mt-6 space-y-2.5 text-xs">
                    <p className="font-bold text-gray-300">সক্রিয় কুপন কোডসমূহ:</p>
                    {coupons.map((c) => (
                      <div key={c.code} className="flex justify-between items-center bg-black/40 border border-zinc-900 p-3 rounded-xl">
                        <div>
                          <span className="font-bold text-yellow-400 font-mono text-sm">{c.code}</span>
                          <span className="text-gray-400 ml-3">ছাড়: {c.type === 'flat' ? `${c.discountAmount}৳` : `${c.discountAmount}%`} (সর্বনিম্ন ক্রয়: {c.minPurchase}৳)</span>
                        </div>
                        <button
                          onClick={() => deleteCoupon(c.code)}
                          className="text-red-500 hover:text-red-400"
                        >
                          মুছুন
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* SEO and Tracking Parameters */}
                <div className="bg-zinc-950/60 border border-zinc-900 p-6 rounded-2xl">
                  <h3 className="text-sm font-bold text-yellow-500 border-b border-zinc-850 pb-2 mb-4">SEO সেটিংস ও ট্র্যাকিং পিক্সেল (Marketing Logs)</h3>
                  
                  <div className="space-y-4 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-gray-400 block mb-1">এসইও মেটা শিরোনাম (Meta Title):</label>
                        <input
                          type="text"
                          value={localWebsite.seoTitle}
                          onChange={(e) => setLocalWebsite({ ...localWebsite, seoTitle: e.target.value })}
                          className="w-full bg-black border border-zinc-800 py-2 px-3 rounded-xl text-white"
                        />
                      </div>
                      <div>
                        <label className="text-gray-400 block mb-1">ফেসবুক পিক্সেল আইডি (Pixel ID):</label>
                        <input
                          type="text"
                          value={localWebsite.pixelId}
                          onChange={(e) => setLocalWebsite({ ...localWebsite, pixelId: e.target.value })}
                          className="w-full bg-black border border-zinc-800 py-2 px-3 rounded-xl text-white font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-gray-400 block mb-1">এসইও মেটা বর্ণনা (Meta Description):</label>
                      <textarea
                        rows={2}
                        value={localWebsite.seoDescription}
                        onChange={(e) => setLocalWebsite({ ...localWebsite, seoDescription: e.target.value })}
                        className="w-full bg-black border border-zinc-800 py-2 px-3 rounded-xl text-white"
                      />
                    </div>

                    <button
                      onClick={handleSaveWebsite}
                      className="w-full bg-gradient-to-r from-yellow-600 to-yellow-400 text-black font-extrabold py-3 rounded-xl cursor-pointer"
                    >
                      এসইও সেটিংস সংরক্ষণ করুন
                    </button>
                  </div>
                </div>

              </div>
            )}

            {/* ------------------------------------------
                SUB VIEW: PAYMENTS (Enable / Disable numbers)
                ------------------------------------------ */}
            {activeMenu === 'payments' && (
              <div className="bg-zinc-950/60 border border-zinc-900 p-6 rounded-2xl space-y-6">
                <div className="border-b border-zinc-850 pb-3">
                  <h3 className="text-sm font-bold text-yellow-500">পেমেন্ট গেটওয়ে সেটিংস</h3>
                  <p className="text-[10px] text-gray-500 mt-1">ক্যাশ অন ডেলিভারি এবং মোবাইল ওয়ালেট বিকাশ, নগদ, রকেটের নম্বর নিয়ন্ত্রণ করুন</p>
                </div>

                <div className="space-y-4 text-xs">
                  {/* COD */}
                  <div className="flex items-center justify-between bg-black/40 p-4 border border-zinc-900 rounded-xl">
                    <label className="flex items-center gap-2 cursor-pointer font-bold text-white">
                      <input 
                        type="checkbox" 
                        checked={localPayment.codEnabled} 
                        onChange={(e) => setLocalPayment({ ...localPayment, codEnabled: e.target.checked })} 
                        className="accent-yellow-500 h-4 w-4" 
                      />
                      ক্যাশ অন ডেলিভারি (COD) সক্রিয় রাখুন
                    </label>
                    <span className="text-[9px] bg-green-700/10 text-green-400 px-2 py-0.5 rounded uppercase">একটিভ</span>
                  </div>

                  {/* bKash */}
                  <div className="bg-black/40 p-4 border border-zinc-900 rounded-xl space-y-3">
                    <label className="flex items-center gap-2 cursor-pointer font-bold text-white">
                      <input 
                        type="checkbox" 
                        checked={localPayment.bkashEnabled} 
                        onChange={(e) => setLocalPayment({ ...localPayment, bkashEnabled: e.target.checked })} 
                        className="accent-yellow-500 h-4 w-4" 
                      />
                      বিকাশ পেমেন্ট গেটওয়ে সক্রিয় রাখুন
                    </label>
                    <div>
                      <label className="text-gray-400 block mb-1">বিকাশ পার্সোনাল মোবাইল নম্বর:</label>
                      <input
                        type="tel"
                        value={localPayment.bkashNumber}
                        onChange={(e) => setLocalPayment({ ...localPayment, bkashNumber: e.target.value })}
                        className="w-full bg-black border border-zinc-800 py-2 px-3 rounded-xl text-white font-mono"
                      />
                    </div>
                  </div>

                  {/* Nagad */}
                  <div className="bg-black/40 p-4 border border-zinc-900 rounded-xl space-y-3">
                    <label className="flex items-center gap-2 cursor-pointer font-bold text-white">
                      <input 
                        type="checkbox" 
                        checked={localPayment.nagadEnabled} 
                        onChange={(e) => setLocalPayment({ ...localPayment, nagadEnabled: e.target.checked })} 
                        className="accent-yellow-500 h-4 w-4" 
                      />
                      নগদ পেমেন্ট গেটওয়ে সক্রিয় রাখুন
                    </label>
                    <div>
                      <label className="text-gray-400 block mb-1">নগদ পার্সোনাল মোবাইল নম্বর:</label>
                      <input
                        type="tel"
                        value={localPayment.nagadNumber}
                        onChange={(e) => setLocalPayment({ ...localPayment, nagadNumber: e.target.value })}
                        className="w-full bg-black border border-zinc-800 py-2 px-3 rounded-xl text-white font-mono"
                      />
                    </div>
                  </div>

                  {/* Rocket */}
                  <div className="bg-black/40 p-4 border border-zinc-900 rounded-xl space-y-3">
                    <label className="flex items-center gap-2 cursor-pointer font-bold text-white">
                      <input 
                        type="checkbox" 
                        checked={localPayment.rocketEnabled} 
                        onChange={(e) => setLocalPayment({ ...localPayment, rocketEnabled: e.target.checked })} 
                        className="accent-yellow-500 h-4 w-4" 
                      />
                      রকেট পেমেন্ট গেটওয়ে সক্রিয় রাখুন
                    </label>
                    <div>
                      <label className="text-gray-400 block mb-1">রকেট পার্সোনাল মোবাইল নম্বর:</label>
                      <input
                        type="tel"
                        value={localPayment.rocketNumber}
                        onChange={(e) => setLocalPayment({ ...localPayment, rocketNumber: e.target.value })}
                        className="w-full bg-black border border-zinc-800 py-2 px-3 rounded-xl text-white font-mono"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleSavePayment}
                    className="w-full bg-gradient-to-r from-yellow-600 to-yellow-400 text-black font-extrabold py-3 rounded-xl cursor-pointer"
                  >
                    পেমেন্ট গেটওয়ে সেটিংস সংরক্ষণ করুন
                  </button>
                </div>
              </div>
            )}

            {/* ------------------------------------------
                SUB VIEW: DELIVERY (Charges and Thresholds)
                ------------------------------------------ */}
            {activeMenu === 'delivery' && (
              <div className="bg-zinc-950/60 border border-zinc-900 p-6 rounded-2xl space-y-6">
                <div className="border-b border-zinc-850 pb-3">
                  <h3 className="text-sm font-bold text-yellow-500">ডেলিভারি চার্জ ও কুরিয়ার সেটিংস</h3>
                  <p className="text-[10px] text-gray-500 mt-1">ঢাকা সিটি ও ঢাকার বাইরের ডেলিভারি চার্জের পরিমাণ এবং ফ্রী ডেলিভারি অপশন কনফিগার করুন</p>
                </div>

                <div className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-gray-400 block mb-1">ঢাকার ভেতর ডেলিভারি চার্জ (৳):</label>
                      <input
                        type="number"
                        value={localDelivery.insideDhakaCharge}
                        onChange={(e) => setLocalDelivery({ ...localDelivery, insideDhakaCharge: Number(e.target.value) })}
                        className="w-full bg-black border border-zinc-800 py-2.5 px-3.5 rounded-xl text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-gray-400 block mb-1">ঢাকার বাইরে ডেলিভারি চার্জ (৳):</label>
                      <input
                        type="number"
                        value={localDelivery.outsideDhakaCharge}
                        onChange={(e) => setLocalDelivery({ ...localDelivery, outsideDhakaCharge: Number(e.target.value) })}
                        className="w-full bg-black border border-zinc-800 py-2.5 px-3.5 rounded-xl text-white font-mono"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-zinc-900 space-y-3">
                    <label className="flex items-center gap-2 cursor-pointer font-bold text-white mb-2">
                      <input 
                        type="checkbox" 
                        checked={localDelivery.isFreeDeliveryEnabled} 
                        onChange={(e) => setLocalDelivery({ ...localDelivery, isFreeDeliveryEnabled: e.target.checked })} 
                        className="accent-yellow-500 h-4 w-4" 
                      />
                      ফ্রি ডেলিভারি স্লট চালু রাখুন (Free Delivery Slot)
                    </label>

                    <div>
                      <label className="text-gray-400 block mb-1">কত টাকার উপরে অর্ডার করলে ডেলিভারি চার্জ ফ্রী হবে (৳):</label>
                      <input
                        type="number"
                        value={localDelivery.freeDeliveryThreshold}
                        onChange={(e) => setLocalDelivery({ ...localDelivery, freeDeliveryThreshold: Number(e.target.value) })}
                        className="w-full bg-black border border-zinc-800 py-2.5 px-3.5 rounded-xl text-white font-mono"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleSaveDelivery}
                    className="w-full bg-gradient-to-r from-yellow-600 to-yellow-400 text-black font-extrabold py-3 rounded-xl cursor-pointer"
                  >
                    ডেলিভারি পলিসি সেটিংস সংরক্ষণ করুন
                  </button>
                </div>
              </div>
            )}

            {/* ------------------------------------------
                SUB VIEW: SETTINGS (General store preferences)
                ------------------------------------------ */}
            {activeMenu === 'settings' && (
              <div className="bg-zinc-950/60 border border-zinc-900 p-6 rounded-2xl space-y-6">
                <div className="border-b border-zinc-850 pb-3">
                  <h3 className="text-sm font-bold text-yellow-500">সাধারণ ওয়েবসাইট ও ব্র্যান্ড সেটিংস</h3>
                  <p className="text-[10px] text-gray-500 mt-1">লোগো টেক্সট, স্লোগান, ইমেইল, আউটলেট কন্টাক্ট এবং সোশ্যাল লিংকসমূহ</p>
                </div>

                <div className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-gray-400 block mb-1">ওয়েবসাইট ব্র্যান্ডের নাম (English):</label>
                      <input
                        type="text"
                        value={localWebsite.websiteName}
                        onChange={(e) => setLocalWebsite({ ...localWebsite, websiteName: e.target.value })}
                        className="w-full bg-black border border-zinc-800 py-2.5 px-3.5 rounded-xl text-white font-bold"
                      />
                    </div>
                    <div>
                      <label className="text-gray-400 block mb-1">লোগো স্লোগান (Subtext - English):</label>
                      <input
                        type="text"
                        value={localWebsite.logoSubtext}
                        onChange={(e) => setLocalWebsite({ ...localWebsite, logoSubtext: e.target.value })}
                        className="w-full bg-black border border-zinc-800 py-2.5 px-3.5 rounded-xl text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-gray-400 block mb-1">হেল্পলাইন ফোন নম্বর:</label>
                      <input
                        type="text"
                        value={localWebsite.contactPhone}
                        onChange={(e) => setLocalWebsite({ ...localWebsite, contactPhone: e.target.value })}
                        className="w-full bg-black border border-zinc-800 py-2.5 px-3.5 rounded-xl text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-gray-400 block mb-1">হোয়াটসঅ্যাপ চ্যাট নম্বর:</label>
                      <input
                        type="text"
                        value={localWebsite.whatsappNumber}
                        onChange={(e) => setLocalWebsite({ ...localWebsite, whatsappNumber: e.target.value })}
                        className="w-full bg-black border border-zinc-800 py-2.5 px-3.5 rounded-xl text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-gray-400 block mb-1">অফিসিয়াল কাস্টমার সাপোর্ট ইমেইল:</label>
                      <input
                        type="text"
                        value={localWebsite.contactEmail}
                        onChange={(e) => setLocalWebsite({ ...localWebsite, contactEmail: e.target.value })}
                        className="w-full bg-black border border-zinc-800 py-2.5 px-3.5 rounded-xl text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-zinc-900">
                    <div>
                      <label className="text-gray-400 block mb-1">ফেসবুক লিংক:</label>
                      <input
                        type="text"
                        value={localWebsite.facebookUrl}
                        onChange={(e) => setLocalWebsite({ ...localWebsite, facebookUrl: e.target.value })}
                        className="w-full bg-black border border-zinc-800 py-2.5 px-3.5 rounded-xl text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-gray-400 block mb-1">মেসেঞ্জার লিংক:</label>
                      <input
                        type="text"
                        value={localWebsite.messengerUrl}
                        onChange={(e) => setLocalWebsite({ ...localWebsite, messengerUrl: e.target.value })}
                        className="w-full bg-black border border-zinc-800 py-2.5 px-3.5 rounded-xl text-white font-mono"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-zinc-900">
                    <label className="text-gray-400 block mb-1">গোপনীয়তা নীতি (Privacy Policy):</label>
                    <textarea
                      rows={3}
                      value={localWebsite.privacyPolicy}
                      onChange={(e) => setLocalWebsite({ ...localWebsite, privacyPolicy: e.target.value })}
                      className="w-full bg-black border border-zinc-800 py-2.5 px-3.5 rounded-xl text-white"
                    />
                  </div>

                  <div>
                    <label className="text-gray-400 block mb-1">ব্যবহারের শর্তাবলী (Terms & Conditions):</label>
                    <textarea
                      rows={3}
                      value={localWebsite.termsConditions}
                      onChange={(e) => setLocalWebsite({ ...localWebsite, termsConditions: e.target.value })}
                      className="w-full bg-black border border-zinc-800 py-2.5 px-3.5 rounded-xl text-white"
                    />
                  </div>

                  <button
                    onClick={handleSaveWebsite}
                    className="w-full bg-gradient-to-r from-yellow-600 to-yellow-400 text-black font-extrabold py-3 rounded-xl cursor-pointer"
                  >
                     ব্র্যান্ড সেটিংস সংরক্ষণ করুন
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>
      </div>

      {/* Category Creation / Editing Modal */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-zinc-900 pb-3">
              <h4 className="text-yellow-400 font-serif font-bold text-sm">
                {editingCategory ? 'ক্যাটাগরি সম্পাদনা করুন' : 'নতুন ক্যাটাগরি যোগ করুন'}
              </h4>
              <button 
                onClick={() => { setIsCategoryModalOpen(false); setEditingCategory(null); }}
                className="text-gray-400 hover:text-white cursor-pointer"
              >
                <XCircle className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="space-y-4 text-xs">
              <div>
                <label className="text-gray-400 block mb-1">ক্যাটাগরির নাম (বাংলা/English):</label>
                <input
                  type="text"
                  required
                  value={catName}
                  onChange={(e) => setCatName(e.target.value)}
                  placeholder="যেমন: প্রিমিয়াম আবায়া"
                  className="w-full bg-black border border-zinc-800 py-2.5 px-3 rounded-xl text-white font-bold focus:border-yellow-500/50 outline-none"
                />
              </div>

              <div>
                <label className="text-gray-400 block mb-1">ক্যাটাগরি Slug (URL friendly - English, optional):</label>
                <input
                  type="text"
                  value={catSlug}
                  onChange={(e) => setCatSlug(e.target.value)}
                  placeholder="যেমন: premium-abaya"
                  className="w-full bg-black border border-zinc-800 py-2.5 px-3 rounded-xl text-white font-mono focus:border-yellow-500/50 outline-none"
                />
              </div>

              <div>
                <label className="text-gray-400 block mb-1">ক্যাটাগরি ইমেজ URL (Unsplash or direct image link):</label>
                <input
                  type="url"
                  value={catImage}
                  onChange={(e) => setCatImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-black border border-zinc-800 py-2.5 px-3 rounded-xl text-white font-mono focus:border-yellow-500/50 outline-none"
                />
              </div>

              <div className="flex gap-3 pt-3 border-t border-zinc-900">
                <button
                  type="button"
                  onClick={() => { setIsCategoryModalOpen(false); setEditingCategory(null); }}
                  className="flex-1 bg-zinc-900 hover:bg-zinc-850 text-gray-400 py-2.5 rounded-xl font-bold cursor-pointer transition-all"
                >
                  বাতিল করুন
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-yellow-500 hover:bg-yellow-400 text-black py-2.5 rounded-xl font-extrabold cursor-pointer transition-all"
                >
                  {editingCategory ? 'আপডেট করুন' : 'যোগ করুন'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Customer Creation / Editing Modal */}
      {isCustomerModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-zinc-900 pb-3">
              <h4 className="text-yellow-400 font-serif font-bold text-sm">
                {editingCustomer ? 'গ্রাহক তথ্য সম্পাদনা করুন' : 'নতুন গ্রাহক যুক্ত করুন'}
              </h4>
              <button 
                onClick={() => { setIsCustomerModalOpen(false); setEditingCustomer(null); }}
                className="text-gray-400 hover:text-white cursor-pointer"
              >
                <XCircle className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCustomer} className="space-y-4 text-xs">
              <div>
                <label className="text-gray-400 block mb-1">গ্রাহকের নাম (Full Name):</label>
                <input
                  type="text"
                  required
                  value={custName}
                  onChange={(e) => setCustName(e.target.value)}
                  placeholder="যেমন: আয়েশা রহমান"
                  className="w-full bg-black border border-zinc-800 py-2.5 px-3 rounded-xl text-white font-bold focus:border-yellow-500/50 outline-none"
                />
              </div>

              <div>
                <label className="text-gray-400 block mb-1">ইমেইল ঠিকানা (Email Address):</label>
                <input
                  type="email"
                  required
                  value={custEmail}
                  onChange={(e) => setCustEmail(e.target.value)}
                  placeholder="যেমন: customer@gmail.com"
                  className="w-full bg-black border border-zinc-800 py-2.5 px-3 rounded-xl text-white font-mono focus:border-yellow-500/50 outline-none"
                />
              </div>

              <div>
                <label className="text-gray-400 block mb-1">মোবাইল নম্বর (Phone Number):</label>
                <input
                  type="tel"
                  required
                  value={custPhone}
                  onChange={(e) => setCustPhone(e.target.value)}
                  placeholder="যেমন: 01712345678"
                  className="w-full bg-black border border-zinc-800 py-2.5 px-3 rounded-xl text-white font-mono focus:border-yellow-500/50 outline-none"
                />
              </div>

              <div>
                <label className="text-gray-400 block mb-1">জেলা / ডেলিভারি এলাকা (District):</label>
                <select
                  value={custDistrict}
                  onChange={(e) => setCustDistrict(e.target.value)}
                  className="w-full bg-black border border-zinc-800 py-2.5 px-3 rounded-xl text-white font-bold focus:border-yellow-500/50 outline-none"
                >
                  <option value="">নির্বাচন করুন</option>
                  <option value="Dhaka">Dhaka (ঢাকার ভেতর)</option>
                  <option value="Chittagong">Chittagong</option>
                  <option value="Sylhet">Sylhet</option>
                  <option value="Rajshahi">Rajshahi</option>
                  <option value="Khulna">Khulna</option>
                  <option value="Barisal">Barisal</option>
                  <option value="Rangpur">Rangpur</option>
                  <option value="Mymensingh">Mymensingh</option>
                  <option value="Other">ঢাকার বাইরে (অন্যান্য জেলা)</option>
                </select>
              </div>

              <div>
                <label className="text-gray-400 block mb-1">বিস্তারিত ডেলিভারি ঠিকানা (Detailed Address):</label>
                <textarea
                  rows={2}
                  value={custAddress}
                  onChange={(e) => setCustAddress(e.target.value)}
                  placeholder="যেমন: বাসা নং ১২, রোড ৩, সেক্টর ৪, উত্তরা, ঢাকা"
                  className="w-full bg-black border border-zinc-800 py-2.5 px-3 rounded-xl text-white focus:border-yellow-500/50 outline-none"
                />
              </div>

              <div className="flex gap-3 pt-3 border-t border-zinc-900">
                <button
                  type="button"
                  onClick={() => { setIsCustomerModalOpen(false); setEditingCustomer(null); }}
                  className="flex-1 bg-zinc-900 hover:bg-zinc-850 text-gray-400 py-2.5 rounded-xl font-bold cursor-pointer transition-all"
                >
                  বাতিল করুন
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-yellow-500 hover:bg-yellow-400 text-black py-2.5 rounded-xl font-extrabold cursor-pointer transition-all"
                >
                  {editingCustomer ? 'আপডেট করুন' : 'যুক্ত করুন'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
