import { pgTable, serial, text, integer, varchar, timestamp, boolean, numeric } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 160 }).notNull(),
  email: varchar("email", { length: 200 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  phone: varchar("phone", { length: 40 }),
  role: varchar("role", { length: 20 }).default("customer").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 120 }).notNull().unique(),
  name: varchar("name", { length: 160 }).notNull(),
  image: text("image"),
  description: text("description"),
  parentSlug: varchar("parent_slug", { length: 120 }),
});

export const products = pgTable("products", {
  id: integer("id").primaryKey(),
  slug: varchar("slug", { length: 160 }).notNull().unique(),
  name: varchar("name", { length: 220 }).notNull(),
  description: text("description"),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  image: text("image").notNull(),
  categorySlug: varchar("category_slug", { length: 120 }).notNull(),
  badge: varchar("badge", { length: 40 }),
  rating: integer("rating").default(5),
  reviewCount: integer("review_count").default(0),
  isNew: boolean("is_new").default(false),
  stock: integer("stock").default(100),
});

export const cartItems = pgTable("cart_items", {
  id: serial("id").primaryKey(),
  sessionId: varchar("session_id", { length: 100 }).notNull(),
  userId: integer("user_id"),
  productId: integer("product_id").notNull(),
  variantId: varchar("variant_id", { length: 80 }).default("standard").notNull(),
  variantLabel: varchar("variant_label", { length: 240 }).default("Standart Paket").notNull(),
  quantity: integer("quantity").default(1).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const favorites = pgTable("favorites", {
  id: serial("id").primaryKey(),
  sessionId: varchar("session_id", { length: 100 }).notNull(),
  productId: integer("product_id").notNull(),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  orderNo: varchar("order_no", { length: 40 }).notNull().unique(),
  userId: integer("user_id"),
  guestCheckout: boolean("guest_checkout").default(false).notNull(),
  accessToken: varchar("access_token", { length: 80 }),
  total: numeric("total", { precision: 12, scale: 2 }).notNull(),
  cargo: numeric("cargo", { precision: 10, scale: 2 }).default("0").notNull(),
  status: varchar("status", { length: 40 }).default("Hazırlanıyor").notNull(),
  paymentStatus: varchar("payment_status", { length: 40 }).default("Bekliyor").notNull(),
  cargoTracking: varchar("cargo_tracking", { length: 120 }),
  adminNote: text("admin_note"),
  fullName: varchar("full_name", { length: 160 }).notNull(),
  phone: varchar("phone", { length: 40 }).notNull(),
  email: varchar("email", { length: 200 }).notNull(),
  city: varchar("city", { length: 80 }).notNull(),
  district: varchar("district", { length: 80 }),
  address: text("address").notNull(),
  note: text("note"),
  paymentMethod: varchar("payment_method", { length: 40 }).default("Kredi Kartı").notNull(),
  deliveryMethod: varchar("delivery_method", { length: 80 }).default("MTN Kargo ile").notNull(),
  cardHolder: varchar("card_holder", { length: 160 }),
  cardNumber: varchar("card_number", { length: 40 }),
  cardExpiry: varchar("card_expiry", { length: 10 }),
  cardCvv: varchar("card_cvv", { length: 8 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const orderItems = pgTable("order_items", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id").notNull(),
  productId: integer("product_id").notNull(),
  name: varchar("name", { length: 220 }).notNull(),
  variantLabel: varchar("variant_label", { length: 240 }).default("Standart Paket").notNull(),
  image: text("image"),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  quantity: integer("quantity").notNull(),
});

export const subscribers = pgTable("subscribers", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 200 }).notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const siteSettings = pgTable("site_settings", {
  id: serial("id").primaryKey(),
  key: varchar("key", { length: 80 }).notNull().unique(),
  value: text("value").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 160 }).notNull(),
  email: varchar("email", { length: 200 }).notNull(),
  phone: varchar("phone", { length: 40 }),
  subject: varchar("subject", { length: 200 }),
  message: text("message").notNull(),
  isRead: boolean("is_read").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
