import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { orders, orderItems } from "@/db/schema";
import { ensureSeeded, getCurrentAdmin } from "@/lib/server";

export const ORDER_STATUSES = ["Hazırlanıyor", "Kargoya Verildi", "Yolda", "Teslim Edildi", "İptal Edildi"];
export const PAYMENT_STATUSES = ["Bekliyor", "WhatsApp Onayı Bekliyor", "Ödendi", "Kısmen Ödendi", "İade Edildi", "Teslimatta Ödenecek"];

async function requireAdmin(request: Request) {
  await ensureSeeded();
  return getCurrentAdmin(request);
}

export async function GET(request: Request) {
  const admin = await requireAdmin(request);
  if (!admin) return NextResponse.json({ error: "Yönetici girişi gerekli." }, { status: 401 });
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") ?? "";
  const q = (searchParams.get("q") ?? "").trim().toLowerCase();
  try {
    const rows = await db.select().from(orders).orderBy(desc(orders.createdAt));
    const items = await db.select().from(orderItems);
    const filtered = rows.filter((o) =>
      (!status || o.status === status) &&
      (!q || o.orderNo.toLowerCase().includes(q) || o.fullName.toLowerCase().includes(q) || o.email.toLowerCase().includes(q) || o.phone.includes(q))
    );
    return NextResponse.json({ orders: filtered.map((o) => ({ ...o, items: items.filter((i) => i.orderId === o.id) })) });
  } catch (e) {
    console.error("admin orders GET", e);
    return NextResponse.json({ error: "Siparişler alınamadı." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const admin = await requireAdmin(request);
  if (!admin) return NextResponse.json({ error: "Yönetici girişi gerekli." }, { status: 401 });
  const body = await request.json().catch(() => ({}));
  const id = Number(body.id);
  if (!id) return NextResponse.json({ error: "Sipariş bulunamadı." }, { status: 400 });
  const patch: Record<string, unknown> = { updatedAt: new Date() };
  if (body.status && ORDER_STATUSES.includes(body.status)) patch.status = body.status;
  if (body.paymentStatus && PAYMENT_STATUSES.includes(body.paymentStatus)) patch.paymentStatus = body.paymentStatus;
  if (typeof body.deliveryType === "string") patch.deliveryType = body.deliveryType.trim() || null;
  if (typeof body.cargoTracking === "string") patch.cargoTracking = body.cargoTracking.trim();
  if (typeof body.adminNote === "string") patch.adminNote = body.adminNote.trim();
  if (typeof body.fullName === "string" && body.fullName.trim()) patch.fullName = body.fullName.trim();
  if (typeof body.phone === "string" && body.phone.trim()) patch.phone = body.phone.trim();
  if (typeof body.email === "string" && body.email.trim()) patch.email = body.email.trim().toLowerCase();
  if (typeof body.city === "string" && body.city.trim()) patch.city = body.city.trim();
  if (typeof body.district === "string") patch.district = body.district.trim();
  if (typeof body.address === "string" && body.address.trim()) patch.address = body.address.trim();
  try {
    const [updated] = await db.update(orders).set(patch).where(eq(orders.id, id)).returning();
    if (!updated) return NextResponse.json({ error: "Sipariş bulunamadı." }, { status: 404 });
    const items = await db.select().from(orderItems).where(eq(orderItems.orderId, id));
    return NextResponse.json({ order: { ...updated, items } });
  } catch (e) {
    console.error("admin orders PATCH", e);
    return NextResponse.json({ error: "Sipariş güncellenemedi." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const admin = await requireAdmin(request);
  if (!admin) return NextResponse.json({ error: "Yönetici girişi gerekli." }, { status: 401 });
  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get("id"));
  if (!id) return NextResponse.json({ error: "Sipariş bulunamadı." }, { status: 400 });
  try {
    await db.delete(orderItems).where(eq(orderItems.orderId, id));
    await db.delete(orders).where(eq(orders.id, id));
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("admin orders DELETE", e);
    return NextResponse.json({ error: "Sipariş silinemedi." }, { status: 500 });
  }
}
