import { pgTable, serial, text, integer, boolean, real, timestamp } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  name: text('name'),
  phone: text('phone'),
  savedAddress: text('saved_address'),
  district: text('district'),
  wishlist: text('wishlist').array(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const products = pgTable('products', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  category: text('category').notNull(),
  description: text('description').notNull(),
  fabricDetails: text('fabric_details').notNull(),
  careInstructions: text('care_instructions').notNull(),
  images: text('images').array().notNull(),
  videoUrl: text('video_url'),
  sizes: text('sizes').array().notNull(),
  colors: text('colors').array().notNull(),
  price: integer('price').notNull(),
  discountPrice: integer('discount_price'),
  stock: integer('stock').notNull(),
  isNewArrival: boolean('is_new_arrival').default(false).notNull(),
  isBestSeller: boolean('is_best_seller').default(false).notNull(),
  isTrending: boolean('is_trending').default(false).notNull(),
  isExclusive: boolean('is_exclusive').default(false).notNull(),
  rating: real('rating').default(5.0).notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const reviews = pgTable('reviews', {
  id: text('id').primaryKey(),
  productId: text('product_id').notNull().references(() => products.id, { onDelete: 'cascade' }),
  customerName: text('customer_name').notNull(),
  rating: integer('rating').notNull(),
  comment: text('comment').notNull(),
  date: text('date').notNull(),
});

export const orders = pgTable('orders', {
  id: text('id').primaryKey(),
  customerId: text('customer_id'),
  customerName: text('customer_name').notNull(),
  customerEmail: text('customer_email').notNull(),
  customerPhone: text('customer_phone').notNull(),
  address: text('address').notNull(),
  district: text('district').notNull(),
  paymentMethod: text('payment_method').notNull(),
  paymentNumber: text('payment_number'),
  trxId: text('trx_id'),
  subtotal: integer('subtotal').notNull(),
  deliveryCharge: integer('delivery_charge').notNull(),
  discount: integer('discount').notNull(),
  total: integer('total').notNull(),
  status: text('status').notNull(),
  orderDate: text('order_date').notNull(),
  couponCode: text('coupon_code'),
});

export const orderItems = pgTable('order_items', {
  id: serial('id').primaryKey(),
  orderId: text('order_id').notNull().references(() => orders.id, { onDelete: 'cascade' }),
  productId: text('product_id').notNull(),
  productName: text('product_name').notNull(),
  image: text('image').notNull(),
  price: integer('price').notNull(),
  quantity: integer('quantity').notNull(),
  selectedSize: text('selected_size').notNull(),
  selectedColor: text('selected_color').notNull(),
});

export const coupons = pgTable('coupons', {
  code: text('code').primaryKey(),
  discountAmount: integer('discount_amount').notNull(),
  type: text('type').notNull(),
  minPurchase: integer('min_purchase').notNull(),
  isActive: boolean('is_active').default(true).notNull(),
});

export const settings = pgTable('settings', {
  key: text('key').primaryKey(),
  value: text('value').notNull(),
});

export const chatMessages = pgTable('chat_messages', {
  id: text('id').primaryKey(),
  sender: text('sender').notNull(),
  text: text('text').notNull(),
  timestamp: text('timestamp').notNull(),
  userName: text('user_name').notNull(),
});

export const visitors = pgTable('visitors', {
  id: serial('id').primaryKey(),
  count: integer('count').notNull().default(0),
});

export const categories = pgTable('categories', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  slug: text('slug').notNull(),
  image: text('image'),
});

