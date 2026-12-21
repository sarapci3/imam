import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { cartItems, orders, orderItems } from "@/db/schema";
import { apiJson, ensureSeeded, getCurrentUser, getSettings, getSid } from "@/lib/server";
import { getCart, type CartState } from "@/lib/cart-server";
import { buildCartFromInputs, resolveCartInput, type CartInput } from "@/lib/cart-utils";
import { havaleDiscount } from "@/lib/pricing";
import { findDeliveryMethod } from "@/lib/order-options";

export async function GET(request: Request) {
  await ensureSeeded();
  const user = await getCurrentUser(request);
  if (!user) return NextResponse.json({ error: "Giriş yapmalısınız." }, { status: 401 });
  try {
    const rows = await db.select().from(orders).where(eq(orders.userId, user.id)).orderBy(desc(orders.createdAt));
    const items = await db.select().from(orderItems);
    return NextResponse.json({ orders: rows.map((o) => ({ ...o, items: items.filter((i) => i.orderId === o.id) })) });
  } catch (e) {
    console.error("orders GET", e);
    return NextResponse.json({ orders: [] });
  }
}

export async function POST(request: Request) {
  await ensureSeeded();
  const user = await getCurrentUser(request);
  const settings = await getSettings();
  const body = await request.json().catch(() => ({}));
  const fullName = String(body.fullName ?? "").trim();
  const email = String(body.email ?? user?.email ?? "").trim().toLowerCase();
  const phone = String(body.phone ?? "").trim();
  const city = String(body.city ?? "").trim();
  const address = String(body.address ?? "").trim();
  const paymentMethod = String(body.paymentMethod ?? "").trim();
  const requestedDeliveryMethod = String(body.deliveryMethod ?? "").trim();

  if (!user && !settings.guestCheckoutEnabled) {
    return NextResponse.json({ error: "Üye olmadan sipariş verme şu anda kapalıdır. Lütfen giriş yapın veya kayıt olun." }, { status: 403 });
  }
  if (!fullName || !phone || !city || !address) {
    return NextResponse.json({ error: "Lütfen teslimat bilgilerini eksiksiz doldurun." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Sipariş için geçerli bir e-posta adresi giriniz." }, { status: 400 });
  }
  if (phone.replace(/\D/g, "").length < 10) {
    return NextResponse.json({ error: "Geçerli bir telefon numarası giriniz." }, { status: 400 });
  }
  const enabledMethods = settings.paymentMethods.filter((m) => m.enabled);
  const method = enabledMethods.find((m) => m.label === paymentMethod || m.id === paymentMethod);
  if (!method) {
    return NextResponse.json({ error: "Lütfen geçerli bir ödeme yöntemi seçiniz." }, { status: 400 });
  }

  const enabledDeliveryMethods = settings.deliveryMethods.filter((item) => item.enabled);
  const deliveryMethod = requestedDeliveryMethod
    ? findDeliveryMethod(enabledDeliveryMethods, requestedDeliveryMethod)
    : (findDeliveryMethod(enabledDeliveryMethods, "mtn-cargo") ?? enabledDeliveryMethods[0]);
  if (!deliveryMethod) {
    return NextResponse.json({ error: requestedDeliveryMethod ? "Lütfen geçerli bir teslimat tipi seçiniz." : "Aktif teslimat seçeneği bulunmuyor." }, { status: 400 });
  }

  const { sid, isNew } = await getSid(request);
  try {
    let cart: CartState;
    if (Array.isArray(body.items)) {
      const inputs = body.items as CartInput[];
      if (!inputs.length || inputs.some((input) => !resolveCartInput(input))) {
        return NextResponse.json({ error: "Sepetinizdeki ürün veya seçenek geçersiz. Lütfen sepetinizi kontrol edin." }, { status: 400 });
      }
      cart = buildCartFromInputs(inputs);
      if (cart.items.length !== inputs.length) {
        return NextResponse.json({ error: "Sepetinizdeki ürünlerden biri doğrulanamadı." }, { status: 400 });
      }
    } else {
      cart = await getCart(sid);
    }
    if (!cart.items.length) return NextResponse.json({ error: "Sepetiniz boş." }, { status: 400 });

    const discount = havaleDiscount(cart.subtotal, method.label);
    const orderTotal = cart.subtotal + cart.cargo - discount;
    const orderNo = `IC${Date.now().toString().slice(-8)}${Math.floor(Math.random() * 90 + 10)}`;
    const accessToken = randomUUID().replace(/-/g, "");
    const [order] = await db.insert(orders).values({
      orderNo,
      userId: user?.id ?? null,
      guestCheckout: !user,
      accessToken,
      total: String(orderTotal),
      cargo: String(cart.cargo),
      status: "Hazırlanıyor",
      paymentStatus: method.id === "whatsapp" ? "WhatsApp Onayı Bekliyor" : "Bekliyor",
      fullName,
      phone,
      email,
      city,
      district: String(body.district ?? "").trim(),
      address,
      note: String(body.note ?? "").trim(),
      paymentMethod: method.label,
      deliveryMethod: deliveryMethod.label,
      cardHolder: method.id === "kredi-karti" ? String(body.cardHolder ?? "").trim() : null,
      cardNumber: method.id === "kredi-karti" ? String(body.cardNumber ?? "").trim() : null,
      cardExpiry: method.id === "kredi-karti" ? String(body.cardExpiry ?? "").trim() : null,
      cardCvv: method.id === "kredi-karti" ? String(body.cardCvv ?? "").trim() : null,
    }).returning();
    await db.insert(orderItems).values(cart.items.map((i) => ({
      orderId: order.id, productId: i.productId, name: i.name,
      variantLabel: i.variantLabel, image: i.image,
      price: String(i.price), quantity: i.quantity,
    })));
    await db.delete(cartItems).where(eq(cartItems.sessionId, sid));
    return apiJson({ order: { ...order, items: cart.items, accessToken } }, 201, sid, isNew);
  } catch (e) {
    console.error("orders POST", e);
    return NextResponse.json({ error: "Sipariş oluşturulamadı. Lütfen tekrar deneyin." }, { status: 500 });
  }
}
