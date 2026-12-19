import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { ensureSeeded, getCurrentAdmin, getSettings, hashPassword, normalizePaymentMethods, updateSettings, verifyPassword, type SiteSettings } from "@/lib/server";
import { normalizeDeliveryMethods } from "@/lib/order-options";

export async function GET(request: Request) {
  await ensureSeeded();
  const admin = await getCurrentAdmin(request);
  if (!admin) return NextResponse.json({ error: "Yönetici girişi gerekli." }, { status: 401 });
  return NextResponse.json({ settings: await getSettings() });
}

export async function PUT(request: Request) {
  const admin = await getCurrentAdmin(request);
  if (!admin) return NextResponse.json({ error: "Yönetici girişi gerekli." }, { status: 401 });
  const body = await request.json().catch(() => ({}));
  const patch: Partial<SiteSettings> = {};
  if (typeof body.storeName === "string") patch.storeName = body.storeName.trim();
  if (typeof body.phone === "string") patch.phone = body.phone.trim();
  if (typeof body.email === "string") patch.email = body.email.trim();
  if (typeof body.address === "string") patch.address = body.address.trim();
  if (typeof body.whatsappNumber === "string") patch.whatsappNumber = body.whatsappNumber.trim();
  if (Array.isArray(body.announcements)) patch.announcements = body.announcements.map((a: unknown) => String(a).trim()).filter(Boolean).slice(0, 8);
  if (body.freeCargoLimit !== undefined) patch.freeCargoLimit = Math.max(0, Number(body.freeCargoLimit) || 0);
  if (body.cargoFee !== undefined) patch.cargoFee = Math.max(0, Number(body.cargoFee) || 0);
  if (typeof body.guestCheckoutEnabled === "boolean") patch.guestCheckoutEnabled = body.guestCheckoutEnabled;
  if (Array.isArray(body.paymentMethods)) {
    patch.paymentMethods = normalizePaymentMethods(body.paymentMethods.map((m: { id?: unknown; label?: unknown; enabled?: unknown; description?: unknown }) => ({
      id: String(m.id ?? "").trim(),
      label: String(m.label ?? "").trim(),
      enabled: m.enabled === true,
      description: String(m.description ?? "").trim(),
    })).filter((m: { id: string; label: string }) => m.id && m.label));
  }
  if (Array.isArray(body.deliveryMethods)) {
    patch.deliveryMethods = normalizeDeliveryMethods(body.deliveryMethods.map((m: { id?: unknown; label?: unknown; enabled?: unknown; description?: unknown }) => ({
      id: String(m.id ?? "").trim(),
      label: String(m.label ?? "").trim(),
      enabled: m.enabled === true,
      description: String(m.description ?? "").trim(),
    })));
  }
  if (typeof body.bankInfo === "string") patch.bankInfo = body.bankInfo;
  try {
    await updateSettings(patch);
    return NextResponse.json({ settings: await getSettings() });
  } catch (e) {
    console.error("admin settings", e);
    return NextResponse.json({ error: "Ayarlar kaydedilemedi." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const admin = await getCurrentAdmin(request);
  if (!admin) return NextResponse.json({ error: "Yönetici girişi gerekli." }, { status: 401 });
  const body = await request.json().catch(() => ({}));
  const currentPassword = String(body.currentPassword ?? "");
  const newPassword = String(body.newPassword ?? "");
  if (newPassword.length < 6) return NextResponse.json({ error: "Yeni şifre en az 6 karakter olmalıdır." }, { status: 400 });
  const [me] = await db.select().from(users).where(eq(users.id, admin.id)).limit(1);
  if (!me || !verifyPassword(currentPassword, me.passwordHash)) {
    return NextResponse.json({ error: "Mevcut şifre hatalı." }, { status: 401 });
  }
  await db.update(users).set({ passwordHash: hashPassword(newPassword) }).where(eq(users.id, admin.id));
  return NextResponse.json({ ok: true });
}
