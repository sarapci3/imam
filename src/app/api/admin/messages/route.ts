import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";
import { ensureSeeded, getCurrentAdmin } from "@/lib/server";

export async function GET(request: Request) {
  await ensureSeeded();
  const admin = await getCurrentAdmin(request);
  if (!admin) return NextResponse.json({ error: "Yönetici girişi gerekli." }, { status: 401 });
  const messages = await db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt));
  return NextResponse.json({ messages });
}

export async function PATCH(request: Request) {
  const admin = await getCurrentAdmin(request);
  if (!admin) return NextResponse.json({ error: "Yönetici girişi gerekli." }, { status: 401 });
  const body = await request.json().catch(() => ({}));
  const id = Number(body.id);
  if (!id) return NextResponse.json({ error: "Mesaj bulunamadı." }, { status: 400 });
  await db.update(contactMessages).set({ isRead: true }).where(eq(contactMessages.id, id));
  return NextResponse.json({ ok: true });
}
