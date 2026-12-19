import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { attachAdminSession, createAdminToken, ensureSeeded, verifyPassword } from "@/lib/server";

export async function POST(request: Request) {
  await ensureSeeded();
  const body = await request.json().catch(() => ({}));
  const email = String(body.email ?? "").trim().toLowerCase();
  const password = String(body.password ?? "");
  if (!email || !password) return NextResponse.json({ error: "E-posta ve şifre zorunludur." }, { status: 400 });
  try {
    const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
    if (!user || user.role !== "admin" || !verifyPassword(password, user.passwordHash)) {
      return NextResponse.json({ error: "Yönetici e-posta veya şifre hatalı." }, { status: 401 });
    }
    const token = createAdminToken(user.id);
    const res = NextResponse.json({ admin: { id: user.id, name: user.name, email: user.email }, token });
    return attachAdminSession(res, user.id, request);
  } catch (e) {
    console.error("admin login", e);
    return NextResponse.json({ error: "Giriş yapılamadı." }, { status: 500 });
  }
}
