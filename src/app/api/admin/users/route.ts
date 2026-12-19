import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { orders, users } from "@/db/schema";
import { ensureSeeded, getCurrentAdmin } from "@/lib/server";

export async function GET(request: Request) {
  await ensureSeeded();
  const admin = await getCurrentAdmin(request);
  if (!admin) return NextResponse.json({ error: "Yönetici girişi gerekli." }, { status: 401 });
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") ?? "").trim().toLowerCase();
  try {
    const rows = await db.select({ id: users.id, name: users.name, email: users.email, phone: users.phone, role: users.role, createdAt: users.createdAt }).from(users).orderBy(desc(users.createdAt));
    const allOrders = await db.select({ userId: orders.userId, total: orders.total }).from(orders);
    const filtered = rows.filter((u) => !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || (u.phone ?? "").includes(q));
    return NextResponse.json({
      users: filtered.map((u) => {
        const mine = allOrders.filter((o) => o.userId === u.id);
        return { ...u, orderCount: mine.length, totalSpent: mine.reduce((sum, o) => sum + Number(o.total), 0) };
      }),
    });
  } catch (e) {
    console.error("admin users", e);
    return NextResponse.json({ error: "Kullanıcılar alınamadı." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const admin = await getCurrentAdmin(request);
  if (!admin) return NextResponse.json({ error: "Yönetici girişi gerekli." }, { status: 401 });
  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get("id"));
  if (!id || id === admin.id) return NextResponse.json({ error: "Bu kullanıcı silinemez." }, { status: 400 });
  try {
    await db.update(orders).set({ userId: null }).where(eq(orders.userId, id));
    await db.delete(users).where(eq(users.id, id));
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("admin user delete", e);
    return NextResponse.json({ error: "Kullanıcı silinemedi." }, { status: 500 });
  }
}
