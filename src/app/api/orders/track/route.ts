import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { orders, orderItems } from "@/db/schema";
import { ensureSeeded } from "@/lib/server";

export async function POST(request: Request) {
  await ensureSeeded();
  const body = await request.json().catch(() => ({}));
  const orderNo = String(body.orderNo ?? "").trim().toUpperCase();
  const email = String(body.email ?? "").trim().toLowerCase();
  const phone = String(body.phone ?? "").trim();
  const accessToken = String(body.accessToken ?? "").trim();
  if (!orderNo || (!email && !phone && !accessToken)) {
    return NextResponse.json({ error: "Sipariş numarası ve e-posta veya telefon bilgisi zorunludur." }, { status: 400 });
  }
  try {
    const [order] = await db.select().from(orders).where(eq(orders.orderNo, orderNo)).limit(1);
    if (!order) return NextResponse.json({ error: "Sipariş bulunamadı." }, { status: 404 });
    const matches = (accessToken && order.accessToken === accessToken) ||
      (email && order.email.toLowerCase() === email) ||
      (phone && order.phone === phone);
    if (!matches) return NextResponse.json({ error: "Bilgiler sipariş ile eşleşmiyor." }, { status: 403 });
    const items = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id));
    return NextResponse.json({ order: { ...order, accessToken: undefined, items } });
  } catch (e) {
    console.error("order track", e);
    return NextResponse.json({ error: "Sipariş sorgulanamadı." }, { status: 500 });
  }
}
