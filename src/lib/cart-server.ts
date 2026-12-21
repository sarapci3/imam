import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { cartItems } from "@/db/schema";
import { getProductById, getSingleVariant, getVariant, type Product, type ProductVariant } from "@/lib/catalog";
import { getSettings } from "@/lib/server";

export type CartItem = {
  id: number;
  productId: number;
  variantId: string;
  variantLabel: string;
  quantity: number;
  name: string;
  slug: string;
  image: string;
  price: number;
  lineTotal: number;
};

export type CartState = {
  items: CartItem[];
  count: number;
  subtotal: number;
  cargo: number;
  total: number;
  freeCargoRemaining: number;
};

export function resolvePurchasableVariant(product: Product, variantId?: string | null) {
  const selected = getVariant(product, variantId);
  if (selected) return selected;
  return getSingleVariant(product);
}

export async function getCart(sid: string): Promise<CartState> {
  const rows = await db.select().from(cartItems).where(eq(cartItems.sessionId, sid));
  const items: CartItem[] = rows.flatMap((r) => {
    const p = getProductById(r.productId);
    if (!p) return [];
    const variant = resolvePurchasableVariant(p, r.variantId) ?? p.variants[0];
    if (!variant) return [];
    return [{
      id: r.id,
      productId: p.id,
      variantId: variant.id,
      variantLabel: variant.label,
      quantity: r.quantity,
      name: p.name,
      slug: p.slug,
      image: p.image,
      price: variant.price,
      lineTotal: variant.price * r.quantity,
    }];
  });
  const subtotal = items.reduce((s, i) => s + i.lineTotal, 0);
  const settings = await getSettings();
  const cargo = subtotal === 0 || subtotal >= settings.freeCargoLimit ? 0 : settings.cargoFee;
  return {
    items,
    count: items.reduce((s, i) => s + i.quantity, 0),
    subtotal,
    cargo,
    total: subtotal + cargo,
    freeCargoRemaining: Math.max(0, settings.freeCargoLimit - subtotal),
  };
}

export async function setCartQuantity(sid: string, itemId: number, quantity: number, userId: number | null) {
  const [existing] = await db.select().from(cartItems)
    .where(and(eq(cartItems.sessionId, sid), eq(cartItems.id, itemId))).limit(1);
  if (!existing) return false;
  if (quantity <= 0) {
    await db.delete(cartItems).where(eq(cartItems.id, existing.id));
  } else {
    await db.update(cartItems).set({ quantity, userId }).where(eq(cartItems.id, existing.id));
  }
  return true;
}

export async function addCartItem(sid: string, product: Product, variant: ProductVariant, quantity: number, userId: number | null) {
  const [existing] = await db.select().from(cartItems).where(and(
    eq(cartItems.sessionId, sid),
    eq(cartItems.productId, product.id),
    eq(cartItems.variantId, variant.id),
  )).limit(1);
  if (existing) {
    await db.update(cartItems).set({
      quantity: Math.min(50, existing.quantity + quantity),
      variantLabel: variant.label,
      userId,
    }).where(eq(cartItems.id, existing.id));
  } else {
    await db.insert(cartItems).values({
      sessionId: sid,
      productId: product.id,
      variantId: variant.id,
      variantLabel: variant.label,
      quantity,
      userId,
    });
  }
}
