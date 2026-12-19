import { NextResponse } from "next/server";
import { desc } from "drizzle-orm";
import { db } from "@/db";
import { orders, users, contactMessages } from "@/db/schema";
import { ensureSeeded, getCurrentAdmin } from "@/lib/server";

export async function GET(request: Request) {
  await ensureSeeded();
  const admin = await getCurrentAdmin(request);
  if (!admin) return NextResponse.json({ error: "Yönetici girişi gerekli." }, { status: 401 });
  try {
    const allOrders = await db.select().from(orders).orderBy(desc(orders.createdAt));
    const allUsers = await db.select({ id: users.id }).from(users);
    const messages = await db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt));
    const revenue = allOrders.filter((o) => o.status !== "İptal Edildi").reduce((sum, o) => sum + Number(o.total), 0);
    return NextResponse.json({
      stats: {
        totalOrders: allOrders.length,
        revenue,
        customers: allUsers.filter((u) => u.id !== admin.id).length,
        pendingOrders: allOrders.filter((o) => o.status === "Hazırlanıyor").length,
        unreadMessages: messages.filter((m) => !m.isRead).length,
        guestOrders: allOrders.filter((o) => o.guestCheckout).length,
      },
      recentOrders: allOrders.slice(0, 8),
    });
  } catch (e) {
    console.error("admin stats", e);
    return NextResponse.json({ error: "İstatistikler alınamadı." }, { status: 500 });
  }
}
