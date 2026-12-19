import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { cartItems } from "@/db/schema";
import { apiJson, ensureSeeded, getCurrentUser, getSid } from "@/lib/server";
import { addCartItem, getCart, resolvePurchasableVariant, setCartQuantity } from "@/lib/cart-server";
import { getProductById } from "@/lib/catalog";

export async function GET(request: Request) {
  await ensureSeeded();
  const { sid, isNew } = await getSid(request);
  try {
    const cart = await getCart(sid);
    const user = await getCurrentUser(request);
    return apiJson({ ...cart, user }, 200, sid, isNew);
  } catch (e) {
    console.error("cart GET", e);
    return apiJson({ error: "Sepet bilgileri alınamadı. Lütfen sayfayı yenileyip tekrar deneyin." }, 500, sid, isNew);
  }
}

export async function POST(request: Request) {
  await ensureSeeded();
  const body = await request.json().catch(() => ({}));
  const productId = Number(body.productId);
  const qty = Math.max(1, Math.min(50, Number(body.quantity ?? 1)));
  const variantId = body.variantId ? String(body.variantId) : null;
  const p = getProductById(productId);
  if (!p) return NextResponse.json({ error: "Ürün bulunamadı." }, { status: 404 });
  const variant = resolvePurchasableVariant(p, variantId);
  if (!variant) {
    return NextResponse.json({ error: "Lütfen sepete eklemeden önce kilo veya tepsi seçeneğini seçiniz." }, { status: 400 });
  }
  if (!variant.inStock) {
    return NextResponse.json({ error: "Seçtiğiniz seçenek şu anda stokta bulunmuyor." }, { status: 400 });
  }
  const { sid, isNew } = await getSid(request);
  const user = await getCurrentUser(request);
  try {
    await addCartItem(sid, p, variant, qty, user?.id ?? null);
    const cart = await getCart(sid);
    return apiJson({ ...cart, user, added: `${p.name} · ${variant.shortLabel}` }, 200, sid, isNew);
  } catch (e) {
    console.error("cart POST", e);
    return NextResponse.json({ error: "Ürün sepete eklenemedi." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const body = await request.json().catch(() => ({}));
  const itemId = Number(body.itemId);
  const quantity = Math.max(0, Math.min(50, Number(body.quantity ?? 0)));
  const { sid, isNew } = await getSid(request);
  const user = await getCurrentUser(request);
  try {
    const updated = await setCartQuantity(sid, itemId, quantity, user?.id ?? null);
    if (!updated) return NextResponse.json({ error: "Sepet satırı bulunamadı." }, { status: 404 });
    return apiJson({ ...(await getCart(sid)), user }, 200, sid, isNew);
  } catch (e) {
    console.error("cart PATCH", e);
    return NextResponse.json({ error: "Sepet güncellenemedi." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const itemId = Number(searchParams.get("itemId"));
  const { sid, isNew } = await getSid(request);
  try {
    if (itemId) {
      await db.delete(cartItems).where(and(eq(cartItems.sessionId, sid), eq(cartItems.id, itemId)));
    } else {
      await db.delete(cartItems).where(eq(cartItems.sessionId, sid));
    }
    return apiJson({ ...(await getCart(sid)) }, 200, sid, isNew);
  } catch (e) {
    console.error("cart DELETE", e);
    return NextResponse.json({ error: "Sepet güncellenemedi." }, { status: 500 });
  }
}
