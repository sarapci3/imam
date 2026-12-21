import { NextResponse } from "next/server";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";
import { ensureSeeded } from "@/lib/server";

export async function POST(request: Request) {
  await ensureSeeded();
  const body = await request.json().catch(() => ({}));
  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim().toLowerCase();
  const message = String(body.message ?? "").trim();
  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 3) {
    return NextResponse.json({ error: "Lütfen ad, geçerli e-posta ve mesaj alanlarını doldurun." }, { status: 400 });
  }
  try {
    await db.insert(contactMessages).values({
      name,
      email,
      phone: String(body.phone ?? "").trim(),
      subject: String(body.subject ?? "").trim(),
      message,
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("contact", e);
    return NextResponse.json({ error: "Mesajınız gönderilemedi." }, { status: 500 });
  }
}
