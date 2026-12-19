import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { attachSession, apiJson, createSessionToken, ensureSeeded, getSid, hashPassword } from "@/lib/server";

export async function POST(request: Request) {
  await ensureSeeded();
  const body = await request.json().catch(() => ({}));
  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim().toLowerCase();
  const password = String(body.password ?? "");
  const phone = String(body.phone ?? "").trim();

  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 6) {
    return NextResponse.json({ error: "Lütfen geçerli ad, e-posta ve en az 6 karakterli şifre giriniz." }, { status: 400 });
  }
  try {
    const existing = await db.select({ id: users.id }).from(users).where(eq(users.email, email)).limit(1);
    if (existing.length) {
      return NextResponse.json({ error: "Bu e-posta adresi ile kayıtlı bir üyelik bulunuyor." }, { status: 409 });
    }
    const [user] = await db.insert(users).values({ name, email, passwordHash: hashPassword(password), phone }).returning();
    const { sid, isNew } = await getSid(request);
    const token = createSessionToken(user.id);
    const res = apiJson({ user: { id: user.id, name: user.name, email: user.email, phone: user.phone }, token }, 201, sid, isNew);
    return attachSession(res, user.id, request);
  } catch (e) {
    console.error("register", e);
    return NextResponse.json({ error: "Kayıt oluşturulamadı. Lütfen tekrar deneyin." }, { status: 500 });
  }
}
