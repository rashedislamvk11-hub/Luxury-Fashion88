import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { db } from './src/db/index.ts';
import { 
  products, reviews, coupons, settings, orders, 
  orderItems, users, chatMessages, visitors, categories 
} from './src/db/schema.ts';
import { eq, desc, sql } from 'drizzle-orm';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // SSE Notifications for Admin Panel
  let sseClients: any[] = [];
  const notifyAdmin = (type: string, data: any) => {
    sseClients.forEach(client => {
      try {
        client.write(`data: ${JSON.stringify({ type, data })}\n\n`);
      } catch (err) {
        console.error('Error writing to SSE client:', err);
      }
    });
  };

  // Body parser limit increased for potential bulk product imports
  app.use(express.json({ limit: '10mb' }));

  // Helper to parse JSON settings or return defaults
  async function getSettingOrDefault(key: string, defaultVal: any) {
    try {
      const rows = await db.select().from(settings).where(eq(settings.key, key)).limit(1);
      if (rows.length > 0) {
        return JSON.parse(rows[0].value);
      }
    } catch (e) {
      console.error(`Error loading setting ${key}:`, e);
    }
    return defaultVal;
  }

  // --- API Routes ---

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  // Init route - fetches all application state from SQL
  app.get('/api/init', async (req, res) => {
    try {
      // 1. Products & Reviews
      const dbProducts = await db.select().from(products);
      const dbReviews = await db.select().from(reviews);
      const productsWithReviews = dbProducts.map(p => ({
        ...p,
        reviews: dbReviews.filter(r => r.productId === p.id)
      }));

      // 2. Coupons
      const dbCoupons = await db.select().from(coupons);

      // 3. Settings (Banners, Delivery, Payment, Website)
      const bannersSetting = await getSettingOrDefault('banners', null);
      const deliverySetting = await getSettingOrDefault('delivery', null);
      const paymentSetting = await getSettingOrDefault('payment', null);
      const websiteSetting = await getSettingOrDefault('website', null);

      // 4. Orders & Items
      const dbOrders = await db.select().from(orders);
      const dbOrderItems = await db.select().from(orderItems);
      const ordersWithItems = dbOrders.map(o => ({
        ...o,
        items: dbOrderItems.filter(item => item.orderId === o.id)
      }));

      // 5. Customers
      const dbCustomers = await db.select().from(users);

      // 6. Visitors Count
      const dbVisitors = await db.select().from(visitors).where(eq(visitors.id, 1)).limit(1);
      const visitorsCount = dbVisitors.length > 0 ? dbVisitors[0].count : 107;

      // 7. Chat Messages
      const dbChats = await db.select().from(chatMessages);

      // 8. Categories (seeding if empty)
      let dbCategories = await db.select().from(categories);
      if (dbCategories.length === 0) {
        const defaultCats = [
          { id: 'cat-1', name: 'প্রিমিয়াম আবায়া', slug: 'premium-abaya', image: 'https://images.unsplash.com/photo-1609357518652-6cf0416f0cbe?auto=format&fit=crop&q=80&w=300' },
          { id: 'cat-2', name: 'থ্রি-পিস', slug: 'three-piece', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=300' },
          { id: 'cat-3', name: 'পাকিস্তানি ড্রেস', slug: 'pakistani-dress', image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=300' },
          { id: 'cat-4', name: 'লাক্সারি গাউন', slug: 'luxury-gown', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=300' },
          { id: 'cat-5', name: 'পার্টি ওয়্যার', slug: 'party-wear', image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=300' },
          { id: 'cat-6', name: 'হিজাব কালেকশন', slug: 'hijab-collection', image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=300' }
        ];
        for (const cat of defaultCats) {
          await db.insert(categories).values(cat);
        }
        dbCategories = await db.select().from(categories);
      }

      res.json({
        products: productsWithReviews,
        coupons: dbCoupons,
        banners: bannersSetting,
        delivery: deliverySetting,
        payment: paymentSetting,
        website: websiteSetting,
        orders: ordersWithItems,
        customers: dbCustomers,
        visitorsCount,
        chatMessages: dbChats,
        categories: dbCategories
      });
    } catch (error: any) {
      console.error('Failed to init app state:', error);
      res.status(500).json({ error: error.message });
    }
  });

  // Products CRUD
  app.post('/api/products', async (req, res) => {
    try {
      const prod = req.body;
      const newId = `prod-${Date.now()}`;
      await db.insert(products).values({
        id: newId,
        name: prod.name,
        category: prod.category,
        description: prod.description,
        fabricDetails: prod.fabricDetails,
        careInstructions: prod.careInstructions,
        images: prod.images,
        videoUrl: prod.videoUrl || null,
        sizes: prod.sizes,
        colors: prod.colors,
        price: prod.price,
        discountPrice: prod.discountPrice || null,
        stock: prod.stock,
        isNewArrival: prod.isNewArrival || false,
        isBestSeller: prod.isBestSeller || false,
        isTrending: prod.isTrending || false,
        isExclusive: prod.isExclusive || false,
        rating: 5.0
      });
      res.json({ success: true, id: newId });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.put('/api/products/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const prod = req.body;
      await db.update(products).set({
        name: prod.name,
        category: prod.category,
        description: prod.description,
        fabricDetails: prod.fabricDetails,
        careInstructions: prod.careInstructions,
        images: prod.images,
        videoUrl: prod.videoUrl || null,
        sizes: prod.sizes,
        colors: prod.colors,
        price: prod.price,
        discountPrice: prod.discountPrice || null,
        stock: prod.stock,
        isNewArrival: prod.isNewArrival,
        isBestSeller: prod.isBestSeller,
        isTrending: prod.isTrending,
        isExclusive: prod.isExclusive
      }).where(eq(products.id, id));
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete('/api/products/:id', async (req, res) => {
    try {
      const { id } = req.params;
      await db.delete(products).where(eq(products.id, id));
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Bulk Product Import
  app.post('/api/products/bulk', async (req, res) => {
    try {
      const { products: items } = req.body;
      if (!Array.isArray(items)) {
        return res.status(400).json({ error: 'Invalid products array' });
      }

      for (const prod of items) {
        const id = prod.id || `prod-${Math.random().toString(36).substring(2, 9)}`;
        await db.insert(products).values({
          id,
          name: prod.name,
          category: prod.category,
          description: prod.description || '',
          fabricDetails: prod.fabricDetails || '',
          careInstructions: prod.careInstructions || '',
          images: Array.isArray(prod.images) ? prod.images : [],
          videoUrl: prod.videoUrl || null,
          sizes: Array.isArray(prod.sizes) ? prod.sizes : ['Free Size'],
          colors: Array.isArray(prod.colors) ? prod.colors : ['Default'],
          price: Number(prod.price) || 0,
          discountPrice: prod.discountPrice ? Number(prod.discountPrice) : null,
          stock: Number(prod.stock) || 0,
          isNewArrival: !!prod.isNewArrival,
          isBestSeller: !!prod.isBestSeller,
          isTrending: !!prod.isTrending,
          isExclusive: !!prod.isExclusive,
          rating: Number(prod.rating) || 5.0
        }).onConflictDoUpdate({
          target: products.id,
          set: {
            name: prod.name,
            category: prod.category,
            description: prod.description || '',
            fabricDetails: prod.fabricDetails || '',
            careInstructions: prod.careInstructions || '',
            images: Array.isArray(prod.images) ? prod.images : [],
            videoUrl: prod.videoUrl || null,
            sizes: Array.isArray(prod.sizes) ? prod.sizes : ['Free Size'],
            colors: Array.isArray(prod.colors) ? prod.colors : ['Default'],
            price: Number(prod.price) || 0,
            discountPrice: prod.discountPrice ? Number(prod.discountPrice) : null,
            stock: Number(prod.stock) || 0,
            isNewArrival: !!prod.isNewArrival,
            isBestSeller: !!prod.isBestSeller,
            isTrending: !!prod.isTrending,
            isExclusive: !!prod.isExclusive,
            rating: Number(prod.rating) || 5.0
          }
        });
      }
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Coupons CRUD
  app.post('/api/coupons', async (req, res) => {
    try {
      const c = req.body;
      await db.insert(coupons).values({
        code: c.code,
        discountAmount: c.discountAmount,
        type: c.type,
        minPurchase: c.minPurchase,
        isActive: true
      });
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.put('/api/coupons/:code', async (req, res) => {
    try {
      const { code } = req.params;
      const c = req.body;
      await db.update(coupons).set({
        discountAmount: c.discountAmount,
        type: c.type,
        minPurchase: c.minPurchase,
        isActive: c.isActive
      }).where(eq(coupons.code, code));
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete('/api/coupons/:code', async (req, res) => {
    try {
      const { code } = req.params;
      await db.delete(coupons).where(eq(coupons.code, code));
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Settings PUT
  app.put('/api/settings/:key', async (req, res) => {
    try {
      const { key } = req.params;
      const val = req.body;
      await db.insert(settings)
        .values({ key, value: JSON.stringify(val) })
        .onConflictDoUpdate({
          target: settings.key,
          set: { value: JSON.stringify(val) }
        });
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // User Sync / Sync Profile
  app.post('/api/users/sync', async (req, res) => {
    try {
      const { uid, email, name, phone, savedAddress, district, wishlist } = req.body;
      const existing = await db.select().from(users).where(eq(users.uid, uid)).limit(1);
      
      let updatedUser;
      if (existing.length > 0) {
        await db.update(users).set({
          email,
          name: name || existing[0].name,
          phone: phone || existing[0].phone,
          savedAddress: savedAddress || existing[0].savedAddress,
          district: district || existing[0].district,
          wishlist: wishlist || existing[0].wishlist
        }).where(eq(users.uid, uid));
        
        const rows = await db.select().from(users).where(eq(users.uid, uid)).limit(1);
        updatedUser = rows[0];
      } else {
        const result = await db.insert(users).values({
          uid,
          email,
          name: name || '',
          phone: phone || '',
          savedAddress: savedAddress || '',
          district: district || '',
          wishlist: wishlist || []
        }).returning();
        updatedUser = result[0];
      }
      res.json(updatedUser);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Update profile attributes directly
  app.put('/api/users/:uid', async (req, res) => {
    try {
      const { uid } = req.params;
      const data = req.body;
      await db.update(users).set({
        name: data.name,
        phone: data.phone,
        savedAddress: data.savedAddress,
        district: data.district,
        wishlist: data.wishlist
      }).where(eq(users.uid, uid));
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Orders creation and tracking
  app.post('/api/orders', async (req, res) => {
    try {
      const order = req.body;
      const newOrderId = `LF-${Date.now()}-${Math.floor(Math.random() * 900 + 100)}`;
      const orderDate = new Date().toISOString().split('T')[0];

      await db.insert(orders).values({
        id: newOrderId,
        customerId: order.customerId || null,
        customerName: order.customerName,
        customerEmail: order.customerEmail,
        customerPhone: order.customerPhone,
        address: order.address,
        district: order.district,
        paymentMethod: order.paymentMethod,
        paymentNumber: order.paymentNumber || null,
        trxId: order.trxId || null,
        subtotal: order.subtotal,
        deliveryCharge: order.deliveryCharge,
        discount: order.discount,
        total: order.total,
        status: 'pending',
        orderDate,
        couponCode: order.couponCode || null
      });

      for (const item of order.items) {
        await db.insert(orderItems).values({
          orderId: newOrderId,
          productId: item.productId,
          productName: item.productName,
          image: item.image,
          price: item.price,
          quantity: item.quantity,
          selectedSize: item.selectedSize,
          selectedColor: item.selectedColor
        });
        
        // Decrement stock for the product
        try {
          const prodRow = await db.select().from(products).where(eq(products.id, item.productId)).limit(1);
          if (prodRow.length > 0) {
            const currentStock = prodRow[0].stock;
            await db.update(products).set({
              stock: Math.max(0, currentStock - item.quantity)
            }).where(eq(products.id, item.productId));
          }
        } catch (errStock) {
          console.error('Failed to update product stock:', errStock);
        }
      }

      const fullOrder = {
        id: newOrderId,
        customerId: order.customerId || null,
        customerName: order.customerName,
        customerEmail: order.customerEmail,
        customerPhone: order.customerPhone,
        address: order.address,
        district: order.district,
        paymentMethod: order.paymentMethod,
        paymentNumber: order.paymentNumber || null,
        trxId: order.trxId || null,
        subtotal: order.subtotal,
        deliveryCharge: order.deliveryCharge,
        discount: order.discount,
        total: order.total,
        status: 'pending',
        orderDate,
        couponCode: order.couponCode || null,
        items: order.items
      };

      notifyAdmin('new_order', fullOrder);

      res.json({ success: true, orderId: newOrderId, orderDate });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.put('/api/orders/:id/status', async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      await db.update(orders).set({ status }).where(eq(orders.id, id));
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete('/api/orders/:id', async (req, res) => {
    try {
      const { id } = req.params;
      await db.delete(orders).where(eq(orders.id, id));
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Chat message sending
  app.post('/api/chat', async (req, res) => {
    try {
      const msg = req.body;
      const newId = `msg-${Date.now()}`;
      await db.insert(chatMessages).values({
        id: newId,
        sender: msg.sender,
        text: msg.text,
        timestamp: new Date().toISOString(),
        userName: msg.userName
      });
      res.json({ success: true, id: newId });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Visitor increment
  app.post('/api/visitors/increment', async (req, res) => {
    try {
      await db.insert(visitors)
        .values({ id: 1, count: 108 })
        .onConflictDoUpdate({
          target: visitors.id,
          set: { count: sql`visitors.count + 1` }
        });
      const rows = await db.select().from(visitors).where(eq(visitors.id, 1)).limit(1);
      res.json({ count: rows[0]?.count || 108 });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Reviews creation
  app.post('/api/reviews', async (req, res) => {
    try {
      const rev = req.body;
      const newId = `rev-${Date.now()}`;
      await db.insert(reviews).values({
        id: newId,
        productId: rev.productId,
        customerName: rev.customerName,
        rating: rev.rating,
        comment: rev.comment,
        date: new Date().toISOString().split('T')[0]
      });
      
      // Re-calculate rating
      try {
        const prodReviews = await db.select().from(reviews).where(eq(reviews.productId, rev.productId));
        if (prodReviews.length > 0) {
          const totalRating = prodReviews.reduce((sum, r) => sum + r.rating, 0);
          const newAvg = parseFloat((totalRating / prodReviews.length).toFixed(1));
          await db.update(products).set({ rating: newAvg }).where(eq(products.id, rev.productId));
        }
      } catch (errRating) {
        console.error('Failed to update product rating:', errRating);
      }

      res.json({ success: true, id: newId });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // SSE Notifications subscription
  app.get('/api/admin/notifications', (req, res) => {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    });
    
    // Add client
    sseClients.push(res);
    
    req.on('close', () => {
      sseClients = sseClients.filter(c => c !== res);
    });
  });

  // Categories CRUD Endpoints
  app.post('/api/categories', async (req, res) => {
    try {
      const cat = req.body;
      const id = cat.id || `cat-${Date.now()}`;
      await db.insert(categories).values({
        id,
        name: cat.name,
        slug: cat.slug || id,
        image: cat.image || null
      });
      res.json({ success: true, id });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.put('/api/categories/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const cat = req.body;
      await db.update(categories).set({
        name: cat.name,
        slug: cat.slug || id,
        image: cat.image || null
      }).where(eq(categories.id, id));
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete('/api/categories/:id', async (req, res) => {
    try {
      const { id } = req.params;
      await db.delete(categories).where(eq(categories.id, id));
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Customer Management CRUD Endpoints
  app.post('/api/users', async (req, res) => {
    try {
      const u = req.body;
      const uid = u.uid || `cust-${Date.now()}`;
      await db.insert(users).values({
        uid,
        email: u.email,
        name: u.name || '',
        phone: u.phone || '',
        savedAddress: u.savedAddress || '',
        district: u.district || '',
        wishlist: u.wishlist || []
      });
      res.json({ success: true, uid });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete('/api/users/:uid', async (req, res) => {
    try {
      const { uid } = req.params;
      await db.delete(users).where(eq(users.uid, uid));
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // --- Vite & Production Static Serving Middleware ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
