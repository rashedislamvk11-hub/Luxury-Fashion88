import { Product, Coupon, BannerSettings, DeliverySettings, PaymentSettings, WebsiteSettings } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'রয়্যাল গোল্ডেন থ্রেড ব্ল্যাক আবায়া',
    category: 'প্রিমিয়াম আবায়া',
    description: 'এটি একটি অত্যন্ত দৃষ্টিনন্দন এবং রাজকীয় ডিজাইনের ব্ল্যাক আবায়া। এতে নিখুঁত হাতের কাজ এবং গোল্ডেন থ্রেড দিয়ে এমব্রয়ডারি করা হয়েছে। দুবাইয়ের প্রিমিয়াম জর্জেট ফেব্রিক দিয়ে তৈরি, যা আপনাকে দেবে আরামদায়ক অনুভূতি এবং রাজকীয় লূক। যেকোনো পার্টি বা বিশেষ অনুষ্ঠানে পরার জন্য এটি একদম পারফেক্ট।',
    fabricDetails: 'প্রিমিয়াম দুবাই চেরি ও জর্জেট ফেব্রিক, সফট এবং লং-লাস্টিং লাক্সারি শাইন।',
    careInstructions: 'শুধুমাত্র ড্রাই ক্লিন করুন। হালকা ইস্ত্রি বা স্টিম ইস্ত্রি ব্যবহার করুন। রোদে সরাসরি শুকাবেন না।',
    images: [
      'https://images.unsplash.com/photo-1609357518652-6cf0416f0cbe?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1000'
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['রয়্যাল ব্ল্যাক', 'ডিপ নেভি ব্লু', 'মেরুন'],
    price: 6500,
    discountPrice: 5200,
    stock: 12,
    isNewArrival: true,
    isBestSeller: true,
    isTrending: true,
    isExclusive: true,
    rating: 4.9,
    reviews: [
      {
        id: 'rev-1',
        customerName: 'তানজিলা রহমান',
        rating: 5,
        comment: 'অসাধারণ কোয়ালিটি! কাপড় অনেক সফট এবং কাজটা একদম রাজকীয়। ছবির চেয়ে বাস্তবে অনেক বেশি সুন্দর। ধন্যবাদ Luxury Fashion!',
        date: '2026-07-10'
      },
      {
        id: 'rev-2',
        customerName: 'নাসরিন সুলতানা',
        rating: 5,
        comment: 'ফেব্রিক অনেক ভালো, ফিটিং একদম পারফেক্ট হয়েছে। ডেলিভারিও খুব দ্রুত পেয়েছি।',
        date: '2026-07-08'
      }
    ]
  },
  {
    id: 'prod-2',
    name: 'লাক্সারি সিকোয়েন্স জর্জেট থ্রি-পিস',
    category: 'থ্রি-পিস',
    description: 'অত্যন্ত সুক্ষ্ম জরি সুতা এবং সিকোয়েন্স ওয়ার্কের এই চমৎকার থ্রি-পিসটি যেকোনো উৎসবের আভিজাত্য বাড়িয়ে দেবে। কামিজের সামনের অংশে আকর্ষণীয় রাজকীয় নকশা এবং ওড়নায় অল-ওভার সিকোয়েন্সের কাজ রয়েছে। সালোয়ারটি প্রিমিয়াম সিল্ক দিয়ে তৈরি যা দীর্ঘস্থায়ী আরাম নিশ্চিত করে।',
    fabricDetails: 'জর্জেট কামিজ, প্রিমিয়াম সিল্ক সালোয়ার এবং শিফন ওড়না।',
    careInstructions: 'ঠাণ্ডা পানিতে হ্যান্ড ওয়াশ করুন অথবা ড্রাই ক্লিন করুন। ক্লোরিন ব্লীচ এড়িয়ে চলুন।',
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1583391265517-35bbadd01209?auto=format&fit=crop&q=80&w=1000'
    ],
    sizes: ['M', 'L', 'XL'],
    colors: ['মিষ্টি পিঙ্ক', 'মিন্ট গ্রিন', 'লাইট গোল্ডেন'],
    price: 4800,
    discountPrice: 3950,
    stock: 18,
    isNewArrival: true,
    isBestSeller: false,
    isTrending: true,
    isExclusive: false,
    rating: 4.7,
    reviews: [
      {
        id: 'rev-3',
        customerName: 'ফারিহা ইসলাম',
        rating: 5,
        comment: 'ড্রেসটি অনেক বেশি গর্জিয়াস। সিকোয়েন্সের কাজগুলো অনেক নিখুঁত। থ্যাংক ইউ!',
        date: '2026-07-09'
      }
    ]
  },
  {
    id: 'prod-3',
    name: 'অরিজিনাল পাকিস্তানি ডিজাইনার লন কালেকশন',
    category: 'পাকিস্তানি ড্রেস',
    description: 'পাকিস্তানি ফ্লোরাল ও জ্যামিতিক প্রিন্টের নান্দনিক কম্বিনেশন। গলার অংশে গর্জিয়াস এমব্রয়ডারি প্যাচ এবং হাতায় এক্সক্লুসিভ লেস ওয়ার্ক রয়েছে। এর পিওর সুতি লন ফেব্রিক বাংলাদেশের গরম আবহাওয়ার জন্য অত্যন্ত উপযোগী ও আরামদায়ক।',
    fabricDetails: '১০০% পিওর পাকিস্তানি সুতি লন, ডিজিটাল প্রিন্টেড ও প্যাচ এমব্রয়ডারি।',
    careInstructions: 'মাইল্ড ডিটারজেন্ট ব্যবহার করুন। ছায়াযুক্ত স্থানে শুকান। ইস্ত্রি করার সময় উল্টো দিক থেকে ইস্ত্রি করুন।',
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=1000'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['ফ্লোরাল ব্লু', 'প্যাস্টেল গ্রিন', 'লেমন ইয়োলো'],
    price: 5200,
    discountPrice: 4200,
    stock: 25,
    isNewArrival: false,
    isBestSeller: true,
    isTrending: true,
    isExclusive: true,
    rating: 4.8,
    reviews: [
      {
        id: 'rev-4',
        customerName: 'সাদিয়া আফরিন',
        rating: 4.8,
        comment: 'ফেব্রিক কোয়ালিটি অসম্ভব চমৎকার! একদম অরিজিনাল পাকিস্তানি ড্রেস। অনেক পছন্দ হয়েছে।',
        date: '2026-07-05'
      }
    ]
  },
  {
    id: 'prod-4',
    name: 'রোমান্টিক ভেলভেট লাক্সারি গাউন',
    category: 'লাক্সারি গাউন',
    description: 'আভিজাত্য আর লাক্সারির অনন্য মিশেলে তৈরি এই ভেলভেট গাউনটি। কোমরের অংশে এবং হাতায় সূক্ষ্ম মেটালিক ফিনিশ এমব্রয়ডারি করা। গর্জিয়াস ফ্লেয়ার এবং ইম্পোর্টেড প্রিমিয়াম ভেলভেট কাপড় আপনাকে যেকোনো রাজকীয় পার্টিতে আকর্ষণের কেন্দ্রবিন্দুতে পরিণত করবে।',
    fabricDetails: 'ইম্পোর্টেড প্রিমিয়াম ভেলভেট ও মাইকো জর্জেট ইনার লেয়ার।',
    careInstructions: 'শুধুমাত্র ড্রাই ক্লিনযোগ্য। কোনোভাবেই ঘরে ধোবেন না। ঝুলিয়ে সংরক্ষণ করুন।',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1518049360754-cf37104d1f28?auto=format&fit=crop&q=80&w=1000'
    ],
    sizes: ['M', 'L', 'XL'],
    colors: ['রয়্যাল মেরুন', 'মিডনাইট ব্ল্যাক', 'এমেরাল্ড গ্রিন'],
    price: 12500,
    discountPrice: 9900,
    stock: 6,
    isNewArrival: true,
    isBestSeller: false,
    isTrending: false,
    isExclusive: true,
    rating: 5.0,
    reviews: []
  },
  {
    id: 'prod-5',
    name: 'এক্সক্লুসিভ বেনারসি সিল্ক পার্টি শাড়ি',
    category: 'পার্টি ওয়্যার',
    description: 'বাঙালি নারীর চিরন্তন সৌন্দর্যে আভিজাত্যের ছোঁয়া দিতে এই পিওর বেনারসি সিল্ক শাড়ি। এতে সোনা ও রুপার জরি সুতা দিয়ে অল-ওভার ঐতিহ্যবাহী নকশা বোনা হয়েছে। পাড় এবং আঁচলের রাজকীয় কাজ এটিকে করে তুলেছে অনন্য এবং স্মরণীয়।',
    fabricDetails: 'পিওর কাতান বেনারসি সিল্ক, প্রিমিয়াম মেটালিক জরি সুতা বুনন।',
    careInstructions: 'বক্সে নরম টিস্যু দিয়ে পেঁচিয়ে ড্রাই প্লেসে সংরক্ষণ করুন। শুধুমাত্র ড্রাই ওয়াশ করবেন।',
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1000'
    ],
    sizes: ['ফ্রি সাইজ'],
    colors: ['মেটাল গোল্ড', 'রয়্যাল রেড', 'ম্যাজেন্টা'],
    price: 15000,
    discountPrice: 13500,
    stock: 5,
    isNewArrival: false,
    isBestSeller: true,
    isTrending: true,
    isExclusive: true,
    rating: 4.9,
    reviews: []
  },
  {
    id: 'prod-6',
    name: 'লাক্সারি জর্জেট কোটি আবায়া ও হিজাব সেট',
    category: 'ইসলামিক ড্রেস',
    description: 'একটি টু-পিস এক্সক্লুসিভ কোটি আবায়া সেট। ইনার পার্ট এবং গর্জিয়াস কটি আলাদাভাবে পরা যায়। কোটি জুড়ে রয়েছে চমৎকার লেস ও এমব্রয়ডারি বর্ডার। সাথে একটি ম্যাচিং প্রিমিয়াম দুবাই শিফন হিজাব একদম ফ্রিতে দেওয়া হচ্ছে।',
    fabricDetails: 'দুবাই ডাবল চেরি ও প্রিমিয়াম ইম্পোর্টেড জর্জেট।',
    careInstructions: 'হালকা ডিটারজেন্ট দিয়ে ঠাণ্ডা পানিতে ধুয়ে নিন। ঝুলিয়ে শুকান। ডাইরেক্ট সানলাইট এড়িয়ে চলুন।',
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1609357518652-6cf0416f0cbe?auto=format&fit=crop&q=80&w=1000'
    ],
    sizes: ['52', '54', '56'],
    colors: ['পেস্ট কালার', 'ল্যাভেন্ডার', 'কফি'],
    price: 5800,
    discountPrice: 4800,
    stock: 15,
    isNewArrival: true,
    isBestSeller: true,
    isTrending: true,
    isExclusive: false,
    rating: 4.8,
    reviews: []
  },
  {
    id: 'prod-7',
    name: 'প্রিমিয়াম জর্জেট এমব্রয়ডারি হিজাব',
    category: 'হিজাব কালেকশন',
    description: 'নরম এবং হালকা ওজনের এই প্রিমিয়াম হিজাবটি দৈনন্দিন ব্যবহারের পাশাপাশি পার্টিতেও ব্যবহার উপযোগী। এর বর্ডারে করা সুক্ষ্ম জড়ির কাজ এবং সিকোয়েন্স ফিনিশিং আপনাকে দিবে এক অনন্য মার্জিত লূক।',
    fabricDetails: 'দুবাই প্রিমিয়াম সফট জর্জেট, সাইড লেস ও জারদজি এমব্রয়ডারি।',
    careInstructions: 'হাতে ওয়াশ করুন। ওয়াশিং মেশিনে ওয়াশ করবেন না। আয়রন করার সময় পাতলা সুতি কাপড় উপরে দিয়ে করুন।',
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1000'
    ],
    sizes: ['স্ট্যান্ডার্ড সাইজ'],
    colors: ['অফ হোয়াইট', 'রোজ গোল্ড', 'ব্ল্যাক'],
    price: 1200,
    discountPrice: 850,
    stock: 50,
    isNewArrival: true,
    isBestSeller: true,
    isTrending: false,
    isExclusive: false,
    rating: 4.6,
    reviews: []
  },
  {
    id: 'prod-8',
    name: 'লাক্সারি কুন্দন জুয়েলারি সেট',
    category: 'প্রিমিয়াম এক্সেসরিজ',
    description: 'মেটালিক ফিনিশের উপর রাজস্থানি স্টাইলের আসল কুন্দন পাথরের অল-ওভার রাজকীয় জুয়েলারি সেট। সেটটিতে রয়েছে একটি চোকার নেকলেস, ম্যাচিং ঝুমকা কানের দুল এবং একটি প্রিমিয়াম মাংটিকা। এটি যেকোনো গর্জিয়াস লেহেঙ্গা বা শাড়ির আভিজাত্য বহুগুণ বাড়িয়ে দেয়।',
    fabricDetails: 'অরিজিনাল কুন্দন পাথর, ২৪ ক্যারেট গোল্ড প্লেটেড বেস মেটাল।',
    careInstructions: 'পানি, সুগন্ধি (পারফিউম) এবং অন্যান্য রাসায়নিক থেকে দূরে রাখুন। ব্যবহারের পর সুতি কাপড় দিয়ে মুছে এয়ার-টাইট বক্সে রাখুন।',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=1000'
    ],
    sizes: ['অ্যাডজাস্টেবল'],
    colors: ['গোল্ডেন হোয়াইট', 'গোল্ডেন মেরুন'],
    price: 4500,
    discountPrice: 3800,
    stock: 8,
    isNewArrival: false,
    isBestSeller: false,
    isTrending: true,
    isExclusive: true,
    rating: 4.9,
    reviews: []
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  { code: 'EID26', discountAmount: 500, type: 'flat', minPurchase: 3000, isActive: true },
  { code: 'LUXURY10', discountAmount: 10, type: 'percentage', minPurchase: 5000, isActive: true },
  { code: 'FREESHIP', discountAmount: 150, type: 'flat', minPurchase: 2000, isActive: true }
];

export const INITIAL_BANNERS: BannerSettings = {
  heroTitle: 'আভিজাত্য ও আস্থার প্রতীক',
  heroSubtitle: 'Luxury Fashion এক্সক্লুসিভ উইমেনস ফ্যাশন কালেকশন',
  heroButtonText: 'কালেকশন দেখুন',
  heroImage: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=1920',
  sliders: [
    'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=1920',
    'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=1920',
    'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=1920'
  ],
  offerBannerText: 'ঈদ স্পেশাল এক্সক্লুসিভ অফার! সকল প্রিমিয়াম আবায়া ও গাউনে পান ২০% পর্যন্ত ছাড়!',
  offerBannerImage: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1200',
  popupActive: true,
  popupImage: 'https://images.unsplash.com/photo-1609357518652-6cf0416f0cbe?auto=format&fit=crop&q=80&w=800',
  popupTitle: 'স্বাগতম Luxury Fashion-এ!',
  popupText: 'আমাদের নতুন ঈদ কালেকশন এবং পাকিস্তানি ডিজাইনার লন স্টক শেষ হওয়ার আগেই অর্ডার করুন। প্রথম অর্ডারে কুপন LUXURY10 ব্যবহার করে পান ১০% ফ্ল্যাট ডিসকাউন্ট!'
};

export const INITIAL_DELIVERY: DeliverySettings = {
  insideDhakaCharge: 80,
  outsideDhakaCharge: 150,
  freeDeliveryThreshold: 5000,
  isFreeDeliveryEnabled: true
};

export const INITIAL_PAYMENT: PaymentSettings = {
  codEnabled: true,
  bkashEnabled: true,
  bkashNumber: '01700000000',
  nagadEnabled: true,
  nagadNumber: '01800000000',
  rocketEnabled: true,
  rocketNumber: '019000000001',
  sslCommerzEnabled: false,
  sslCommerzMerchantId: 'luxury_fashion_online_merchant'
};

export const INITIAL_WEBSITE: WebsiteSettings = {
  logoText: 'Luxury Fashion',
  logoSubtext: 'PREMIUM WOMEN\'S FASHION',
  websiteName: 'Luxury Fashion',
  contactEmail: 'support@luxuryfashion.com',
  contactPhone: '+880 1700-000000',
  whatsappNumber: '+8801700000000',
  facebookUrl: 'https://facebook.com/luxuryfashion.bd',
  instagramUrl: 'https://instagram.com/luxuryfashion.bd',
  tiktokUrl: 'https://tiktok.com/@luxuryfashion.bd',
  messengerUrl: 'https://m.me/luxuryfashion.bd',
  privacyPolicy: 'আমাদের গ্রাহকদের গোপনীয়তা রক্ষা করা আমাদের প্রথম অঙ্গীকার। আপনার ব্যক্তিগত তথ্য যেমন নাম, ফোন নম্বর, ঠিকানা এবং ইমেইল শুধুমাত্র অর্ডার ডেলিভারি এবং কাস্টমার সেবার উদ্দেশ্যে সুরক্ষিতভাবে সংরক্ষণ করা হয়। কোনো প্রকার থার্ড পার্টি বা বিজ্ঞাপন সংস্থার সাথে আপনার ডেটা শেয়ার করা হয় না।',
  termsConditions: '১. আমাদের সকল পণ্য ১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটির নিশ্চয়তাযুক্ত।\n২. ক্যাশ অন ডেলিভারির ক্ষেত্রে ডেলিভারি চার্জ অগ্রিম পে করতে হতে পারে।\n৩. ডেলিভারি ম্যানের সামনে প্রোডাক্ট চেক করে রিসিভ করবেন। যেকোনো সাইজ বা রঙের পরিবর্তনের জন্য ডেলিভারি ম্যান থাকাকালীন সময়ে আমাদের সাথে যোগাযোগ করুন।\n৪. প্রোডাক্ট ওয়াশ বা ট্যাগ খুলে ফেলার পর রিটার্ন বা এক্সচেঞ্জ গ্রহণযোগ্য নয়।',
  seoTitle: 'Luxury Fashion | প্রিমিয়াম উইমেনস ফ্যাশন ও আবায়া কালেকশন',
  seoDescription: 'বাংলাদেশের সেরা লাক্সারি উইমেনস ফ্যাশন ই-কমার্স শপ। প্রিমিয়াম আবায়া, পাকিস্তানি লন, থ্রি-পিস, গাউন, শাড়ি এবং ডিজাইনার হিজাবের এক অনন্য কালেকশন।',
  analyticsId: 'UA-12345678-9',
  pixelId: '9876543210'
};
