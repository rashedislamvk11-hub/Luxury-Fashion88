import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Product, Coupon, BannerSettings, DeliverySettings, 
  PaymentSettings, WebsiteSettings, Order, Customer, ChatMessage, Category 
} from '../types';
import { 
  INITIAL_PRODUCTS, INITIAL_COUPONS, INITIAL_BANNERS, 
  INITIAL_DELIVERY, INITIAL_PAYMENT, INITIAL_WEBSITE 
} from '../data/initialData';

interface AppContextType {
  products: Product[];
  coupons: Coupon[];
  banners: BannerSettings;
  delivery: DeliverySettings;
  payment: PaymentSettings;
  website: WebsiteSettings;
  cart: { product: Product; quantity: number; selectedSize: string; selectedColor: string }[];
  wishlist: string[];
  orders: Order[];
  customers: Customer[];
  categories: Category[];
  currentUser: Customer | null;
  isAdminLoggedIn: boolean;
  adminPasswordHash: string;
  adminNeedsPasswordChange: boolean;
  chatMessages: ChatMessage[];
  visitorsCount: number;
  isLoading: boolean;
  
  // Actions
  addProduct: (product: Omit<Product, 'id' | 'rating' | 'reviews'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  bulkImportProducts: (productsJson: string) => boolean;
  
  addCoupon: (coupon: Coupon) => void;
  updateCoupon: (coupon: Coupon) => void;
  deleteCoupon: (code: string) => void;
  
  updateBanners: (banners: BannerSettings) => void;
  updateDelivery: (delivery: DeliverySettings) => void;
  updatePayment: (payment: PaymentSettings) => void;
  updateWebsite: (website: WebsiteSettings) => void;
  
  addToCart: (product: Product, quantity: number, size: string, color: string) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  updateCartQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  clearCart: () => void;
  
  toggleWishlist: (productId: string) => void;
  
  placeOrder: (orderData: Omit<Order, 'id' | 'orderDate' | 'status'>) => Order;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  deleteOrder: (orderId: string) => void;
  
  registerCustomer: (name: string, email: string, phone: string, password: string) => { success: boolean; message: string };
  loginCustomer: (email: string, password: string) => { success: boolean; message: string };
  logoutCustomer: () => void;
  updateCustomerProfile: (updated: Partial<Customer>) => void;
  
  addCustomer: (customer: Omit<Customer, 'id' | 'passwordHash' | 'wishlist' | 'orders'>) => Promise<{ success: boolean }>;
  updateCustomer: (id: string, updated: Partial<Customer>) => Promise<{ success: boolean }>;
  deleteCustomer: (id: string) => Promise<{ success: boolean }>;

  addCategory: (category: Omit<Category, 'id'>) => Promise<{ success: boolean }>;
  updateCategory: (category: Category) => Promise<{ success: boolean }>;
  deleteCategory: (id: string) => Promise<{ success: boolean }>;
  
  loginAdmin: (email: string, password: string) => { success: boolean; message: string; forceChange: boolean };
  changeAdminPassword: (newPassword: string) => { success: boolean; message: string };
  logoutAdmin: () => void;
  
  sendChatMessage: (text: string, sender: 'customer' | 'admin', userName: string) => void;
  incrementVisitors: () => void;
  addReview: (productId: string, rating: number, comment: string, customerName: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Simple hashing utility (Djb2 string hashing represented as hex)
function hashPassword(str: string): string {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 33) ^ str.charCodeAt(i);
  }
  return (hash >>> 0).toString(16);
}

const DEFAULT_ADMIN_EMAIL = 'rashedislamvk11@gmail.com';
const DEFAULT_ADMIN_HASH = hashPassword('Rashed@700');

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [coupons, setCoupons] = useState<Coupon[]>(INITIAL_COUPONS);
  const [banners, setBanners] = useState<BannerSettings>(INITIAL_BANNERS);
  const [delivery, setDelivery] = useState<DeliverySettings>(INITIAL_DELIVERY);
  const [payment, setPayment] = useState<PaymentSettings>(INITIAL_PAYMENT);
  const [website, setWebsite] = useState<WebsiteSettings>(INITIAL_WEBSITE);
  
  const [cart, setCart] = useState<{ product: Product; quantity: number; selectedSize: string; selectedColor: string }[]>(() => {
    const saved = localStorage.getItem('lf_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('lf_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  
  const [currentUser, setCurrentUser] = useState<Customer | null>(() => {
    const saved = localStorage.getItem('lf_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('lf_admin_logged') === 'true';
  });

  const [adminPasswordHash, setAdminPasswordHash] = useState<string>(() => {
    return localStorage.getItem('lf_admin_hash') || DEFAULT_ADMIN_HASH;
  });

  const [adminNeedsPasswordChange, setAdminNeedsPasswordChange] = useState<boolean>(() => {
    const hasChanged = localStorage.getItem('lf_admin_pass_changed') === 'true';
    return !hasChanged;
  });

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [visitorsCount, setVisitorsCount] = useState<number>(107);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Initialize data from server (SQL) on mount
  useEffect(() => {
    async function loadInitialData() {
      try {
        setIsLoading(true);
        const res = await fetch('/api/init');
        if (!res.ok) throw new Error('Failed to initialize state from API');
        const data = await res.json();
        
        if (data.products && data.products.length > 0) setProducts(data.products);
        if (data.coupons && data.coupons.length > 0) setCoupons(data.coupons);
        if (data.banners) setBanners(data.banners);
        if (data.delivery) setDelivery(data.delivery);
        if (data.payment) setPayment(data.payment);
        if (data.website) setWebsite(data.website);
        if (data.orders) setOrders(data.orders);
        if (data.customers) setCustomers(data.customers);
        if (data.categories) setCategories(data.categories);
        if (data.visitorsCount) setVisitorsCount(data.visitorsCount);
        if (data.chatMessages) setChatMessages(data.chatMessages);
      } catch (err) {
        console.error('Error fetching backend SQL data:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadInitialData();
  }, []);

  // Sync client-only states to LocalStorage
  useEffect(() => {
    localStorage.setItem('lf_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('lf_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('lf_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('lf_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('lf_admin_logged', isAdminLoggedIn ? 'true' : 'false');
  }, [isAdminLoggedIn]);

  useEffect(() => {
    localStorage.setItem('lf_admin_hash', adminPasswordHash);
  }, [adminPasswordHash]);

  // Actions implementation backed by SQL API routes
  const addProduct = async (newProd: Omit<Product, 'id' | 'rating' | 'reviews'>) => {
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProd)
      });
      const data = await res.json();
      if (data.success) {
        const productWithId: Product = {
          ...newProd,
          id: data.id,
          rating: 5.0,
          reviews: []
        };
        setProducts(prev => [productWithId, ...prev]);
      }
    } catch (err) {
      console.error('Failed to create product in SQL:', err);
    }
  };

  const updateProduct = async (updatedProd: Product) => {
    try {
      const res = await fetch(`/api/products/${updatedProd.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedProd)
      });
      const data = await res.json();
      if (data.success) {
        setProducts(prev => prev.map(p => p.id === updatedProd.id ? updatedProd : p));
      }
    } catch (err) {
      console.error('Failed to update product in SQL:', err);
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setProducts(prev => prev.filter(p => p.id !== id));
      }
    } catch (err) {
      console.error('Failed to delete product in SQL:', err);
    }
  };

  const bulkImportProducts = (productsJson: string): boolean => {
    try {
      const parsed = JSON.parse(productsJson);
      if (Array.isArray(parsed)) {
        fetch('/api/products/bulk', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ products: parsed })
        })
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            fetch('/api/init')
              .then(res => res.json())
              .then(initData => {
                if (initData.products) setProducts(initData.products);
              });
          }
        })
        .catch(err => console.error('Bulk import error:', err));
        return true;
      }
      return false;
    } catch (e) {
      console.error(e);
      return false;
    }
  };

  const addCoupon = async (coupon: Coupon) => {
    try {
      const res = await fetch('/api/coupons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(coupon)
      });
      const data = await res.json();
      if (data.success) {
        setCoupons(prev => [...prev.filter(c => c.code !== coupon.code), coupon]);
      }
    } catch (err) {
      console.error('Failed to create coupon:', err);
    }
  };

  const updateCoupon = async (coupon: Coupon) => {
    try {
      const res = await fetch(`/api/coupons/${coupon.code}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(coupon)
      });
      const data = await res.json();
      if (data.success) {
        setCoupons(prev => prev.map(c => c.code === coupon.code ? coupon : c));
      }
    } catch (err) {
      console.error('Failed to update coupon:', err);
    }
  };

  const deleteCoupon = async (code: string) => {
    try {
      const res = await fetch(`/api/coupons/${code}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setCoupons(prev => prev.filter(c => c.code !== code));
      }
    } catch (err) {
      console.error('Failed to delete coupon:', err);
    }
  };

  const updateBanners = async (updated: BannerSettings) => {
    try {
      const res = await fetch('/api/settings/banners', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
      const data = await res.json();
      if (data.success) setBanners(updated);
    } catch (err) {
      console.error(err);
    }
  };

  const updateDelivery = async (updated: DeliverySettings) => {
    try {
      const res = await fetch('/api/settings/delivery', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
      const data = await res.json();
      if (data.success) setDelivery(updated);
    } catch (err) {
      console.error(err);
    }
  };

  const updatePayment = async (updated: PaymentSettings) => {
    try {
      const res = await fetch('/api/settings/payment', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
      const data = await res.json();
      if (data.success) setPayment(updated);
    } catch (err) {
      console.error(err);
    }
  };

  const updateWebsite = async (updated: WebsiteSettings) => {
    try {
      const res = await fetch('/api/settings/website', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
      const data = await res.json();
      if (data.success) setWebsite(updated);
    } catch (err) {
      console.error(err);
    }
  };

  // Cart operations (Client-side, matching specifications)
  const addToCart = (product: Product, quantity: number, size: string, color: string) => {
    setCart(prev => {
      const existsIdx = prev.findIndex(
        item => item.product.id === product.id && 
                item.selectedSize === size && 
                item.selectedColor === color
      );
      if (existsIdx > -1) {
        const copy = [...prev];
        copy[existsIdx].quantity += quantity;
        return copy;
      }
      return [...prev, { product, quantity, selectedSize: size, selectedColor: color }];
    });
  };

  const removeFromCart = (productId: string, size: string, color: string) => {
    setCart(prev => prev.filter(
      item => !(item.product.id === productId && 
                item.selectedSize === size && 
                item.selectedColor === color)
    ));
  };

  const updateCartQuantity = (productId: string, size: string, color: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, color);
      return;
    }
    setCart(prev => prev.map(item => {
      if (item.product.id === productId && item.selectedSize === size && item.selectedColor === color) {
        return { ...item, quantity };
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);

  // Wishlist operations (Client-side with profile SQL sync)
  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      const isStarred = prev.includes(productId);
      const updated = isStarred ? prev.filter(id => id !== productId) : [...prev, productId];
      
      if (currentUser) {
        const updatedUser = { ...currentUser, wishlist: updated };
        setCurrentUser(updatedUser);
        setCustomers(custs => custs.map(c => c.id === currentUser.id ? updatedUser : c));
        
        fetch(`/api/users/${currentUser.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: currentUser.name,
            phone: currentUser.phone,
            savedAddress: currentUser.savedAddress || '',
            district: currentUser.district || '',
            wishlist: updated
          })
        }).catch(err => console.error(err));
      }
      return updated;
    });
  };

  // Place Order (backed by SQL database)
  const placeOrder = (orderData: Omit<Order, 'id' | 'orderDate' | 'status'>) => {
    const tempId = `LF-${Date.now().toString().slice(-6)}`;
    const tempOrder: Order = {
      ...orderData,
      id: tempId,
      status: 'pending',
      orderDate: new Date().toLocaleDateString('bn-BD', { year: 'numeric', month: 'long', day: 'numeric' })
    };

    setOrders(prev => [tempOrder, ...prev]);

    fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData)
    })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        const finalOrder: Order = {
          ...orderData,
          id: data.orderId,
          status: 'pending',
          orderDate: data.orderDate
        };
        setOrders(prev => prev.map(o => o.id === tempId ? finalOrder : o));
        
        orderData.items.forEach(item => {
          setProducts(prods => prods.map(p => {
            if (p.id === item.productId) {
              return { ...p, stock: Math.max(0, p.stock - item.quantity) };
            }
            return p;
          }));
        });
      }
    })
    .catch(err => console.error('Failed to create order in SQL:', err));

    return tempOrder;
  };

  const updateOrderStatus = async (orderId: string, status: Order['status']) => {
    try {
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (data.success) {
        setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const deleteOrder = async (orderId: string) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setOrders(prev => prev.filter(o => o.id !== orderId));
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Customers
  const registerCustomer = (name: string, email: string, phone: string, password: string) => {
    const emailLower = email.toLowerCase().trim();
    if (customers.some(c => c.email.toLowerCase() === emailLower)) {
      return { success: false, message: 'এই ইমেইল দিয়ে ইতোমধ্যে অ্যাকাউন্ট খোলা হয়েছে!' };
    }
    
    const newCust: Customer = {
      id: `cust-${Date.now()}`,
      name,
      email: emailLower,
      phone,
      passwordHash: hashPassword(password),
      wishlist: [],
      orders: []
    };

    fetch('/api/users/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        uid: newCust.id,
        email: newCust.email,
        name: newCust.name,
        phone: newCust.phone,
        savedAddress: '',
        district: '',
        wishlist: []
      })
    }).catch(err => console.error(err));

    setCustomers(prev => [...prev, newCust]);
    setCurrentUser(newCust);
    setWishlist([]);
    return { success: true, message: 'অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে!' };
  };

  const loginCustomer = (email: string, password: string) => {
    const emailLower = email.toLowerCase().trim();
    const hash = hashPassword(password);
    const found = customers.find(c => c.email.toLowerCase() === emailLower && c.passwordHash === hash);
    if (!found) {
      return { success: false, message: 'ভুল ইমেইল অথবা পাসওয়ার্ড! অনুগ্রহ করে আবার চেষ্টা করুন।' };
    }
    
    // Sync login to SQL
    fetch('/api/users/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        uid: found.id,
        email: found.email,
        name: found.name,
        phone: found.phone,
        savedAddress: found.savedAddress || '',
        district: found.district || '',
        wishlist: found.wishlist || []
      })
    })
    .then(res => res.json())
    .then(dbUser => {
      const mergedUser = {
        ...found,
        name: dbUser.name,
        phone: dbUser.phone,
        savedAddress: dbUser.savedAddress,
        district: dbUser.district,
        wishlist: dbUser.wishlist || []
      };
      setCurrentUser(mergedUser);
      setWishlist(mergedUser.wishlist || []);
    })
    .catch(() => {
      // Fallback to local if server is offline
      setCurrentUser(found);
      setWishlist(found.wishlist || []);
    });

    return { success: true, message: 'সফলভাবে লগইন হয়েছে!' };
  };

  const logoutCustomer = () => {
    setCurrentUser(null);
    setWishlist([]);
  };

  const updateCustomerProfile = async (updated: Partial<Customer>) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...updated };
    if (updated.passwordHash) {
      updatedUser.passwordHash = hashPassword(updated.passwordHash);
    }

    try {
      await fetch(`/api/users/${currentUser.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: updatedUser.name,
          phone: updatedUser.phone,
          savedAddress: updatedUser.savedAddress || '',
          district: updatedUser.district || '',
          wishlist: updatedUser.wishlist || []
        })
      });
    } catch (err) {
      console.error(err);
    }

    setCurrentUser(updatedUser);
    setCustomers(prev => prev.map(c => c.id === currentUser.id ? updatedUser : c));
  };

  // Admin Authentication
  const loginAdmin = (email: string, password: string) => {
    const emailLower = email.toLowerCase().trim();
    if (emailLower !== DEFAULT_ADMIN_EMAIL) {
      return { success: false, message: 'ভুল ইমেইল! এই ইমেইলে কোনো অ্যাডমিন অ্যাকাউন্ট নেই।', forceChange: false };
    }

    const hash = hashPassword(password);
    if (hash === adminPasswordHash) {
      setIsAdminLoggedIn(true);
      const isStillDefault = adminPasswordHash === DEFAULT_ADMIN_HASH;
      return { 
        success: true, 
        message: 'স্বাগতম অ্যাডমিনিস্ট্রেটর! ড্যাশবোর্ডে সফলভাবে লগইন হয়েছে।', 
        forceChange: isStillDefault 
      };
    } else {
      return { success: false, message: 'ভুল পাসওয়ার্ড! সঠিক পাসওয়ার্ড দিয়ে পুনরায় চেষ্টা করুন।', forceChange: false };
    }
  };

  const changeAdminPassword = (newPassword: string) => {
    const hash = hashPassword(newPassword);
    setAdminPasswordHash(hash);
    setAdminNeedsPasswordChange(false);
    localStorage.setItem('lf_admin_pass_changed', 'true');
    return { success: true, message: 'পাসওয়ার্ড সফলভাবে পরিবর্তন করা হয়েছে!' };
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
  };

  // Live Chat engine (backed by SQL)
  const sendChatMessage = async (text: string, sender: 'customer' | 'admin', userName: string) => {
    const id = `msg-${Date.now()}`;
    const newMsg: ChatMessage = {
      id,
      sender,
      text,
      timestamp: new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' }),
      userName
    };

    setChatMessages(prev => [...prev, newMsg]);

    try {
      await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newMsg)
      });
    } catch (err) {
      console.error(err);
    }
  };

  // Visitor increment (SQL backed)
  const incrementVisitors = async () => {
    try {
      const res = await fetch('/api/visitors/increment', { method: 'POST' });
      const data = await res.json();
      if (data.count) {
        setVisitorsCount(data.count);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Periodic active visitors simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setVisitorsCount(prev => prev + Math.floor(Math.random() * 3) - 1);
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  const addReview = async (productId: string, rating: number, comment: string, customerName: string) => {
    const revId = `rev-${Date.now()}`;
    const newRev = {
      id: revId,
      productId,
      customerName,
      rating,
      comment,
      date: new Date().toISOString().split('T')[0]
    };

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newRev)
      });
      const data = await res.json();
      if (data.success) {
        setProducts(prods => prods.map(p => {
          if (p.id === productId) {
            const updatedReviews = [...(p.reviews || []), newRev];
            const newAvg = parseFloat((updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length).toFixed(1));
            return {
              ...p,
              reviews: updatedReviews,
              rating: newAvg
            };
          }
          return p;
        }));
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Customers CRUD Actions
  const addCustomer = async (cust: Omit<Customer, 'id' | 'passwordHash' | 'wishlist' | 'orders'>) => {
    try {
      const newId = `cust-${Date.now()}`;
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          uid: newId,
          email: cust.email,
          name: cust.name,
          phone: cust.phone,
          savedAddress: cust.savedAddress || '',
          district: cust.district || '',
          wishlist: []
        })
      });
      const data = await res.json();
      if (data.success) {
        const newCust: Customer = {
          id: newId,
          name: cust.name,
          email: cust.email,
          phone: cust.phone,
          passwordHash: '',
          savedAddress: cust.savedAddress || '',
          district: cust.district || '',
          wishlist: [],
          orders: []
        };
        setCustomers(prev => [...prev, newCust]);
        return { success: true };
      }
    } catch (err) {
      console.error(err);
    }
    return { success: false };
  };

  const updateCustomer = async (uid: string, updated: Partial<Customer>) => {
    try {
      const res = await fetch(`/api/users/${uid}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
      const data = await res.json();
      if (data.success) {
        setCustomers(prev => prev.map(c => c.id === uid ? { ...c, ...updated } : c));
        if (currentUser && currentUser.id === uid) {
          setCurrentUser(prev => prev ? { ...prev, ...updated } : null);
        }
        return { success: true };
      }
    } catch (err) {
      console.error(err);
    }
    return { success: false };
  };

  const deleteCustomer = async (uid: string) => {
    try {
      const res = await fetch(`/api/users/${uid}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setCustomers(prev => prev.filter(c => c.id !== uid));
        if (currentUser && currentUser.id === uid) {
          setCurrentUser(null);
        }
        return { success: true };
      }
    } catch (err) {
      console.error(err);
    }
    return { success: false };
  };

  // Categories CRUD Actions
  const addCategory = async (cat: Omit<Category, 'id'>) => {
    try {
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cat)
      });
      const data = await res.json();
      if (data.success) {
        const newCat = { ...cat, id: data.id };
        setCategories(prev => [...prev, newCat]);
        return { success: true };
      }
    } catch (err) {
      console.error(err);
    }
    return { success: false };
  };

  const updateCategory = async (cat: Category) => {
    try {
      const res = await fetch(`/api/categories/${cat.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cat)
      });
      const data = await res.json();
      if (data.success) {
        setCategories(prev => prev.map(c => c.id === cat.id ? cat : c));
        return { success: true };
      }
    } catch (err) {
      console.error(err);
    }
    return { success: false };
  };

  const deleteCategory = async (id: string) => {
    try {
      const res = await fetch(`/api/categories/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setCategories(prev => prev.filter(c => c.id !== id));
        return { success: true };
      }
    } catch (err) {
      console.error(err);
    }
    return { success: false };
  };

  // SSE Real-time Admin Notifications Listener
  useEffect(() => {
    if (!isAdminLoggedIn) return;

    let eventSource: EventSource | null = null;
    let retryTimeout: any = null;

    function connectSSE() {
      eventSource = new EventSource('/api/admin/notifications');
      
      eventSource.onmessage = (event) => {
        try {
          const payload = JSON.parse(event.data);
          if (payload.type === 'new_order') {
            const newOrder = payload.data;
            
            // Append order if it does not already exist
            setOrders(prev => {
              if (prev.some(o => o.id === newOrder.id)) return prev;
              return [newOrder, ...prev];
            });

            // Generate physical audio sound using Web Audio API
            try {
              const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
              const oscillator = audioCtx.createOscillator();
              const gainNode = audioCtx.createGain();
              oscillator.connect(gainNode);
              gainNode.connect(audioCtx.destination);
              oscillator.type = 'sine';
              oscillator.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
              gainNode.gain.setValueAtTime(0.35, audioCtx.currentTime);
              oscillator.start();
              oscillator.stop(audioCtx.currentTime + 0.15);
              
              setTimeout(() => {
                const osc2 = audioCtx.createOscillator();
                const gain2 = audioCtx.createGain();
                osc2.connect(gain2);
                gain2.connect(audioCtx.destination);
                osc2.type = 'sine';
                osc2.frequency.setValueAtTime(880, audioCtx.currentTime); // A5
                gain2.gain.setValueAtTime(0.35, audioCtx.currentTime);
                osc2.start();
                osc2.stop(audioCtx.currentTime + 0.35);
              }, 150);
            } catch (soundErr) {
              console.warn('Audio feedback failed:', soundErr);
            }

            // Dispatch global CustomEvent for AdminDashboard and App view
            const customEvent = new CustomEvent('admin-new-order-alert', { detail: newOrder });
            window.dispatchEvent(customEvent);
          }
        } catch (e) {
          console.error('Error parsing SSE payload:', e);
        }
      };

      eventSource.onerror = (err) => {
        console.error('SSE Error, reconnecting in 5s...', err);
        if (eventSource) {
          eventSource.close();
        }
        retryTimeout = setTimeout(connectSSE, 5000);
      };
    }

    connectSSE();

    return () => {
      if (eventSource) eventSource.close();
      if (retryTimeout) clearTimeout(retryTimeout);
    };
  }, [isAdminLoggedIn]);

  return (
    <AppContext.Provider value={{
      products, coupons, banners, delivery, payment, website, cart, wishlist, orders,
      customers, categories, currentUser, isAdminLoggedIn, adminPasswordHash, adminNeedsPasswordChange,
      chatMessages, visitorsCount, isLoading,
      addProduct, updateProduct, deleteProduct, bulkImportProducts,
      addCoupon, updateCoupon, deleteCoupon,
      updateBanners, updateDelivery, updatePayment, updateWebsite,
      addToCart, removeFromCart, updateCartQuantity, clearCart,
      toggleWishlist, placeOrder, updateOrderStatus, deleteOrder,
      registerCustomer, loginCustomer, logoutCustomer, updateCustomerProfile,
      addCustomer, updateCustomer, deleteCustomer,
      addCategory, updateCategory, deleteCategory,
      loginAdmin, changeAdminPassword, logoutAdmin,
      sendChatMessage, incrementVisitors, addReview
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
