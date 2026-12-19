import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { cartItems, orders, orderItems } from "@/db/schema";
import { apiJson, ensureSeeded, getCurrentUser, getSettings, getSid } from "@/lib/server";
import { getCart, type CartState } from "@/lib/cart-server";
import { buildCartFromInputs, resolveCartInput, type CartInput } from "@/lib/cart-utils";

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

  const deliveryTypeInput = String(body.deliveryType ?? "").trim();
  const enabledDeliveryTypes = settings.deliveryTypes.filter((d) => d.enabled);
  let deliveryTypeLabel = "";
  let isStorePickup = false;
  if (enabledDeliveryTypes.length > 0) {
    const deliveryType = enabledDeliveryTypes.find((d) => d.label === deliveryTypeInput || d.id === deliveryTypeInput);
    if (!deliveryType) {
      return NextResponse.json({ error: "Lütfen geçerli bir teslimat tipi seçiniz." }, { status: 400 });
    }
    deliveryTypeLabel = deliveryType.label;
    isStorePickup = deliveryType.id === "magazadan-al" || deliveryType.label.toLocaleLowerCase("tr").includes("mağaza");
  } else if (deliveryTypeInput) {
    deliveryTypeLabel = deliveryTypeInput;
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

    // Store pickup has no cargo fee.
    const cargo = isStorePickup ? 0 : cart.cargo;
    const total = cart.subtotal + cargo;

    const orderNo = `IC${Date.now().toString().slice(-8)}${Math.floor(Math.random() * 90 + 10)}`;
    const accessToken = randomUUID().replace(/-/g, "");
    const [order] = await db.insert(orders).values({
      orderNo,
      userId: user?.id ?? null,
      guestCheckout: !user,
      accessToken,
      total: String(total),
      cargo: String(cargo),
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
      deliveryType: deliveryTypeLabel || null,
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
