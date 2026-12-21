import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { attachAdminSession, attachSession, apiJson, createAdminToken, createSessionToken, ensureSeeded, getSid, verifyPassword } from "@/lib/server";

export async function POST(request: Request) {
  await ensureSeeded();
  const body = await request.json().catch(() => ({}));
  const email = String(body.email ?? "").trim().toLowerCase();
  const password = String(body.password ?? "");
  if (!email || !password) return NextResponse.json({ error: "E-posta ve şifre zorunludur." }, { status: 400 });
  try {
    const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return NextResponse.json({ error: "E-posta veya şifre hatalı." }, { status: 401 });
    }
    const { sid, isNew } = await getSid(request);
    const token = createSessionToken(user.id);
    const isAdmin = user.role === "admin";
    const adminToken = isAdmin ? createAdminToken(user.id) : undefined;
    const res = apiJson({
      user: { id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role },
      token,
      ...(adminToken ? { adminToken } : {}),
    }, 200, sid, isNew);
    if (isAdmin) attachAdminSession(res, user.id, request);
    return attachSession(res, user.id, request);
  } catch (e) {
    console.error("login", e);
    return NextResponse.json({ error: "Giriş yapılamadı." }, { status: 500 });
  }
}
