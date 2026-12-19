import { cookies } from "next/headers";
import { createHmac, randomBytes, randomUUID, scryptSync, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { eq, notInArray, sql } from "drizzle-orm";
import { db } from "@/db";
import { users, categories, products as productsTable, siteSettings } from "@/db/schema";
import { categories as catalogCategories, products as catalogProducts } from "@/lib/catalog";
import { DEFAULT_DELIVERY_METHODS, normalizeDeliveryMethods, type DeliveryMethod } from "@/lib/order-options";

export const SESSION_COOKIE = "ic_session";
export const ADMIN_SESSION_COOKIE = "ic_admin_session";
export const SID_COOKIE = "ic_sid";
const SECRET = process.env.SESSION_SECRET || "imam-cagdas-dev-session-secret-1887";

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string) {
  const [salt, key] = stored.split(":");
  if (!salt || !key) return false;
  const hash = scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(key, "hex");
  if (keyBuf.length !== hash.length) return false;
  return timingSafeEqual(hash, keyBuf);
}

function sign(payload: string) {
  return createHmac("sha256", SECRET).update(payload).digest("hex");
}

export function createSessionToken(userId: number) {
  const payload = `${userId}.${Date.now() + 1000 * 60 * 60 * 24 * 30}`;
  return `${payload}.${sign(payload)}`;
}

export function parseSessionToken(token: string | undefined): number | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [id, exp, sig] = parts;
  if (sig !== sign(`${id}.${exp}`) || Number(exp) < Date.now()) return null;
  const userId = Number(id);
  return Number.isFinite(userId) ? userId : null;
}

export function createAdminToken(userId: number) {
  const payload = `admin.${userId}.${Date.now() + 1000 * 60 * 60 * 12}`;
  return `${payload}.${sign(payload)}`;
}

export function parseAdminToken(token: string | undefined): number | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 4 || parts[0] !== "admin") return null;
  const [, id, exp, sig] = parts;
  if (sig !== sign(`admin.${id}.${exp}`) || Number(exp) < Date.now()) return null;
  const userId = Number(id);
  return Number.isFinite(userId) ? userId : null;
}

function requestToken(request: Request | undefined, headerName: string) {
  if (!request) return undefined;
  const header = request.headers.get(headerName)?.trim();
  if (header) return header;
  const query = new URL(request.url).searchParams.get(headerName === "x-ic-session" ? "ic_token" : "ic_admin_token");
  return query?.trim() || undefined;
}

export async function getCurrentUser(request?: Request) {
  const cookieToken = (await cookies()).get(SESSION_COOKIE)?.value;
  const token = requestToken(request, "x-ic-session") ?? cookieToken;
  const userId = parseSessionToken(token);
  if (!userId) return null;
  try {
    const rows = await db.select({ id: users.id, name: users.name, email: users.email, phone: users.phone, role: users.role, createdAt: users.createdAt }).from(users).where(eq(users.id, userId)).limit(1);
    return rows[0] ?? null;
  } catch {
    return null;
  }
}

export async function getCurrentAdmin(request?: Request) {
  let userId = parseAdminToken(requestToken(request, "x-ic-admin-session") ?? (await cookies()).get(ADMIN_SESSION_COOKIE)?.value);
  if (!userId) {
    // A signed-in store account with the admin role can also open the panel (same browser session).
    const storeToken = requestToken(request, "x-ic-session") ?? (await cookies()).get(SESSION_COOKIE)?.value;
    userId = parseSessionToken(storeToken);
  }
  if (!userId) return null;
  try {
    const rows = await db.select({ id: users.id, name: users.name, email: users.email, phone: users.phone, role: users.role, createdAt: users.createdAt }).from(users).where(eq(users.id, userId)).limit(1);
    const user = rows[0];
    return user && user.role === "admin" ? user : null;
  } catch {
    return null;
  }
}

function cookieOptions(request?: Request) {
  const proto = request?.headers.get("x-forwarded-proto") || (request ? new URL(request.url).protocol.replace(":", "") : "");
  const isHttps = proto === "https";
  return {
    httpOnly: true,
    sameSite: (isHttps ? "none" : "lax") as "none" | "lax",
    secure: isHttps,
    path: "/",
  };
}

export function attachSession(res: NextResponse, userId: number, request?: Request) {
  res.cookies.set(SESSION_COOKIE, createSessionToken(userId), { ...cookieOptions(request), maxAge: 60 * 60 * 24 * 30 });
  return res;
}

function adminCookieOptions(request?: Request) {
  const options = cookieOptions(request);
  // Preview/admin iframes are cross-site. Lax cookies are not sent there, so use
  // a Secure None cookie in production; the URL token remains the local fallback.
  const isProduction = process.env.NODE_ENV === "production";
  return {
    ...options,
    sameSite: (isProduction ? "none" : options.sameSite) as "none" | "lax",
    secure: isProduction ? true : options.secure,
  };
}

export function attachAdminSession(res: NextResponse, userId: number, request?: Request) {
  res.cookies.set(ADMIN_SESSION_COOKIE, createAdminToken(userId), { ...adminCookieOptions(request), maxAge: 60 * 60 * 12 });
  return res;
}

export function clearSession(res: NextResponse) {
  res.cookies.set(SESSION_COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
  return res;
}

export function clearAdminSession(res: NextResponse) {
  res.cookies.set(ADMIN_SESSION_COOKIE, "", { ...adminCookieOptions(), httpOnly: true, path: "/", maxAge: 0 });
  return res;
}

export async function getSid(request?: Request): Promise<{ sid: string; isNew: boolean }> {
  const cookieSid = (await cookies()).get(SID_COOKIE)?.value;
  const headerSid = request?.headers.get("x-ic-sid")?.trim();
  const querySid = request ? new URL(request.url).searchParams.get("ic_sid")?.trim() : null;
  const requestedSid = headerSid || querySid;
  const validRequestSid = requestedSid && /^[a-zA-Z0-9-]{16,80}$/.test(requestedSid) ? requestedSid : null;
  const sid = validRequestSid ?? cookieSid ?? randomUUID();
  return { sid, isNew: sid !== cookieSid };
}

export function apiJson(data: unknown, status = 200, sid?: string, isNew = false) {
  const res = NextResponse.json(data, { status });
  if (sid && isNew) {
    res.cookies.set(SID_COOKIE, sid, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 365 });
  }
  return res;
}

// ---------- Site settings ----------
export type PaymentMethod = { id: string; label: string; enabled: boolean; description: string };

export type SiteSettings = {
  storeName: string;
  phone: string;
  email: string;
  address: string;
  whatsappNumber: string;
  announcements: string[];
  freeCargoLimit: number;
  cargoFee: number;
  guestCheckoutEnabled: boolean;
  paymentMethods: PaymentMethod[];
  deliveryMethods: DeliveryMethod[];
  bankInfo: string;
};

const WHATSAPP_METHOD: PaymentMethod = {
  id: "whatsapp",
  label: "WhatsApp ile Sipariş Ver",
  enabled: true,
  description: "Siparişi onaylayın; WhatsApp'a yönlendirilip sipariş numaranız hazır mesaj olarak yazılır.",
};

// Cash on delivery was replaced by WhatsApp ordering. Migrate stored settings automatically.
export function normalizePaymentMethods(list: PaymentMethod[] | undefined): PaymentMethod[] {
  const cleaned = (Array.isArray(list) ? list : []).filter((m) => m && m.id !== "kapida-odeme" && m.id !== "kapida");
  if (!cleaned.some((m) => m.id === "whatsapp")) cleaned.push({ ...WHATSAPP_METHOD });
  return cleaned;
}

export const DEFAULT_SETTINGS: SiteSettings = {
  storeName: "İmam Çağdaş",
  phone: "0342 220 45 45 - 220 70 80",
  email: "bilgi@imamcagdas.com",
  address: "Kale Altı Uzun Çarşı No:49",
  whatsappNumber: "0342 220 45 45",
  announcements: [
    "1887 Yılından Günümüze",
    "Kuşaktan Kuşağa Geçen, Değişmeyen Lezzet",
    "Ücretsiz kargo fırsatı - 2200 TL üzeri siparişlerde!",
    "MTN Kargo İle Saat 15.00 'a Kadar Verilen Siparişler, Aynı Gün Kargo Çıkışı Sağlanmaktadır",
  ],
  freeCargoLimit: 2200,
  cargoFee: 0,
  guestCheckoutEnabled: true,
  paymentMethods: [
    { id: "kredi-karti", label: "Kredi Kartı", enabled: true, description: "Güvenli ödeme" },
    { id: "havale-eft", label: "Havale / EFT", enabled: true, description: "Sipariş sonrası banka hesabımıza havale/EFT yapabilirsiniz." },
    WHATSAPP_METHOD,
  ],
  deliveryMethods: DEFAULT_DELIVERY_METHODS,
  bankInfo: "Banka: Örnek Banka\nHesap Sahibi: İmam Çağdaş Kebap ve Baklava Tic. A.Ş.\nIBAN: TR00 0000 0000 0000 0000 0000 00\nAçıklama: Sipariş numaranızı yazınız.",
};

const SETTING_KEYS: Record<keyof SiteSettings, string> = {
  storeName: "store_name",
  phone: "phone",
  email: "email",
  address: "address",
  whatsappNumber: "whatsapp_number",
  announcements: "announcements",
  freeCargoLimit: "free_cargo_limit",
  cargoFee: "cargo_fee",
  guestCheckoutEnabled: "guest_checkout_enabled",
  paymentMethods: "payment_methods",
  deliveryMethods: "delivery_methods",
  bankInfo: "bank_info",
};

export async function getSettings(): Promise<SiteSettings> {
  try {
    const rows = await db.select().from(siteSettings);
    const map = new Map(rows.map((r) => [r.key, r.value]));
    const get = (key: keyof SiteSettings) => map.get(SETTING_KEYS[key]);
    const parseJson = <T,>(raw: string | undefined, fallback: T): T => {
      if (!raw) return fallback;
      try { return JSON.parse(raw) as T; } catch { return fallback; }
    };
    return {
      storeName: get("storeName") ?? DEFAULT_SETTINGS.storeName,
      phone: get("phone") ?? DEFAULT_SETTINGS.phone,
      email: get("email") ?? DEFAULT_SETTINGS.email,
      address: get("address") ?? DEFAULT_SETTINGS.address,
      whatsappNumber: get("whatsappNumber") ?? DEFAULT_SETTINGS.whatsappNumber,
      announcements: parseJson(get("announcements"), DEFAULT_SETTINGS.announcements),
      freeCargoLimit: Number(get("freeCargoLimit") ?? DEFAULT_SETTINGS.freeCargoLimit) || 0,
      cargoFee: Number(get("cargoFee") ?? DEFAULT_SETTINGS.cargoFee) || 0,
      guestCheckoutEnabled: (get("guestCheckoutEnabled") ?? "true") === "true",
      paymentMethods: normalizePaymentMethods(parseJson(get("paymentMethods"), DEFAULT_SETTINGS.paymentMethods)),
      deliveryMethods: normalizeDeliveryMethods(parseJson(get("deliveryMethods"), DEFAULT_DELIVERY_METHODS)),
      bankInfo: get("bankInfo") ?? DEFAULT_SETTINGS.bankInfo,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function updateSettings(patch: Partial<SiteSettings>) {
  const entries = Object.entries(patch) as [keyof SiteSettings, SiteSettings[keyof SiteSettings]][];
  for (const [key, value] of entries) {
    const serialized = typeof value === "string" ? value : JSON.stringify(value);
    await db.insert(siteSettings).values({ key: SETTING_KEYS[key], value: serialized, updatedAt: new Date() })
      .onConflictDoUpdate({ target: siteSettings.key, set: { value: serialized, updatedAt: new Date() } });
  }
}

async function seedSettings() {
  const rows = await db.select().from(siteSettings);
  const existing = new Map(rows.map((r) => [r.key, r.value]));
  const defaults: Record<string, string> = {
    [SETTING_KEYS.storeName]: DEFAULT_SETTINGS.storeName,
    [SETTING_KEYS.phone]: DEFAULT_SETTINGS.phone,
    [SETTING_KEYS.email]: DEFAULT_SETTINGS.email,
    [SETTING_KEYS.address]: DEFAULT_SETTINGS.address,
    [SETTING_KEYS.whatsappNumber]: DEFAULT_SETTINGS.whatsappNumber,
    [SETTING_KEYS.announcements]: JSON.stringify(DEFAULT_SETTINGS.announcements),
    [SETTING_KEYS.freeCargoLimit]: String(DEFAULT_SETTINGS.freeCargoLimit),
    [SETTING_KEYS.cargoFee]: String(DEFAULT_SETTINGS.cargoFee),
    [SETTING_KEYS.guestCheckoutEnabled]: "true",
    [SETTING_KEYS.paymentMethods]: JSON.stringify(DEFAULT_SETTINGS.paymentMethods),
    [SETTING_KEYS.deliveryMethods]: JSON.stringify(DEFAULT_DELIVERY_METHODS),
    [SETTING_KEYS.bankInfo]: DEFAULT_SETTINGS.bankInfo,
  };
  const missing = Object.entries(defaults).filter(([key]) => !existing.has(key)).map(([key, value]) => ({ key, value }));
  if (missing.length) await db.insert(siteSettings).values(missing);

  // Migrate earlier payment method lists (cash on delivery -> WhatsApp ordering).
  const storedMethods = existing.get(SETTING_KEYS.paymentMethods);
  if (storedMethods) {
    let parsed: PaymentMethod[] = [];
    try { parsed = JSON.parse(storedMethods) as PaymentMethod[]; } catch { parsed = []; }
    const normalized = normalizePaymentMethods(parsed);
    if (JSON.stringify(normalized) !== JSON.stringify(parsed)) {
      await db.update(siteSettings).set({ value: JSON.stringify(normalized), updatedAt: new Date() }).where(eq(siteSettings.key, SETTING_KEYS.paymentMethods));
    }
  }
}

async function seedAdmin() {
  const email = (process.env.ADMIN_EMAIL || "admin@imamcagdas.com").toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "Admin123!";
  const [existing] = await db.select({ id: users.id, role: users.role }).from(users).where(eq(users.email, email)).limit(1);
  if (existing) {
    if (existing.role !== "admin") {
      await db.update(users).set({ role: "admin" }).where(eq(users.id, existing.id));
    }
    return;
  }
  await db.insert(users).values({ name: "Yönetici", email, passwordHash: hashPassword(password), role: "admin" });
}

let seeded = false;
let seedPromise: Promise<void> | null = null;

export async function ensureSeeded() {
  if (seeded) return;
  if (!seedPromise) {
    seedPromise = syncCatalog().finally(() => { seedPromise = null; });
  }
  return seedPromise;
}

async function syncCatalog() {
  try {
    await db.insert(categories).values(catalogCategories.map((c) => ({ slug: c.slug, name: c.name, image: c.image, description: c.description, parentSlug: c.parentSlug ?? null }))).onConflictDoUpdate({
      target: categories.slug,
      set: { name: sql`excluded.name`, image: sql`excluded.image`, description: sql`excluded.description`, parentSlug: sql`excluded.parent_slug` },
    });
    const productValues = catalogProducts.map((p) => ({
      id: p.id, slug: p.slug, name: p.name, description: p.description, price: String(p.price),
      image: p.image, categorySlug: p.categorySlug, badge: p.badge ?? null, rating: p.rating,
      reviewCount: p.reviewCount, isNew: p.isNew, stock: 100,
    }));
    await db.delete(productsTable).where(notInArray(productsTable.id, productValues.map((p) => p.id)));
    await db.insert(productsTable).values(productValues).onConflictDoUpdate({
      target: productsTable.id,
      set: {
        slug: sql`excluded.slug`,
        name: sql`excluded.name`,
        description: sql`excluded.description`,
        price: sql`excluded.price`,
        image: sql`excluded.image`,
        categorySlug: sql`excluded.category_slug`,
        badge: sql`excluded.badge`,
        rating: sql`excluded.rating`,
        reviewCount: sql`excluded.review_count`,
        isNew: sql`excluded.is_new`,
      },
    });
    await seedSettings();
    await seedAdmin();
    seeded = true;
  } catch (e) {
    console.error("seed", e);
    // database might not be migrated yet; static catalog remains source of truth
  }
}
