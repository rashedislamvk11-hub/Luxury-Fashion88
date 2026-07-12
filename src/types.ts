export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  fabricDetails: string;
  careInstructions: string;
  images: string[];
  videoUrl?: string;
  sizes: string[];
  colors: string[];
  price: number;
  discountPrice?: number;
  stock: number;
  isNewArrival: boolean;
  isBestSeller: boolean;
  isTrending: boolean;
  isExclusive: boolean;
  rating: number;
  reviews: Review[];
}

export interface Review {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Order {
  id: string;
  customerId?: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  district: string;
  paymentMethod: 'cod' | 'bkash' | 'nagad' | 'rocket' | 'sslcommerz';
  paymentNumber?: string;
  trxId?: string;
  items: OrderItem[];
  subtotal: number;
  deliveryCharge: number;
  discount: number;
  total: number;
  status: 'pending' | 'processing' | 'delivered' | 'cancelled' | 'returned' | 'refunded';
  orderDate: string;
  couponCode?: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  image: string;
  price: number;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  passwordHash: string; // Stored securely
  savedAddress?: string;
  district?: string;
  wishlist: string[]; // Product IDs
  orders: string[]; // Order IDs
}

export interface Coupon {
  code: string;
  discountAmount: number;
  type: 'flat' | 'percentage';
  minPurchase: number;
  isActive: boolean;
}

export interface BannerSettings {
  heroTitle: string;
  heroSubtitle: string;
  heroButtonText: string;
  heroImage: string;
  sliders: string[];
  offerBannerText: string;
  offerBannerImage: string;
  popupActive: boolean;
  popupImage: string;
  popupTitle: string;
  popupText: string;
}

export interface DeliverySettings {
  insideDhakaCharge: number;
  outsideDhakaCharge: number;
  freeDeliveryThreshold: number;
  isFreeDeliveryEnabled: boolean;
}

export interface PaymentSettings {
  codEnabled: boolean;
  bkashEnabled: boolean;
  bkashNumber: string;
  nagadEnabled: boolean;
  nagadNumber: string;
  rocketEnabled: boolean;
  rocketNumber: string;
  sslCommerzEnabled: boolean;
  sslCommerzMerchantId: string;
}

export interface WebsiteSettings {
  logoText: string;
  logoSubtext: string;
  websiteName: string;
  contactEmail: string;
  contactPhone: string;
  whatsappNumber: string;
  facebookUrl: string;
  instagramUrl: string;
  tiktokUrl: string;
  messengerUrl: string;
  privacyPolicy: string;
  termsConditions: string;
  seoTitle: string;
  seoDescription: string;
  analyticsId: string;
  pixelId: string;
}

export interface ChatMessage {
  id: string;
  sender: 'customer' | 'admin';
  text: string;
  timestamp: string;
  userName: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image?: string;
}
