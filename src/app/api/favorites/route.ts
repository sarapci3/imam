import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { favorites } from "@/db/schema";
import { apiJson, ensureSeeded, getSid } from "@/lib/server";

export async function GET(request: Request) {
  await ensureSeeded();
  const { sid, isNew } = await getSid(request);
  try {
    const rows = await db.select().from(favorites).where(eq(favorites.sessionId, sid));
    return apiJson({ ids: rows.map((r) => r.productId) }, 200, sid, isNew);
  } catch (e) {
    console.error("favorites GET", e);
    return apiJson({ error: "Favoriler alınamadı." }, 500, sid, isNew);
  }
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const productId = Number(body.productId);
  const { sid, isNew } = await getSid(request);
  try {
    const [existing] = await db.select().from(favorites)
      .where(and(eq(favorites.sessionId, sid), eq(favorites.productId, productId))).limit(1);
    let active = false;
    if (existing) {
      await db.delete(favorites).where(eq(favorites.id, existing.id));
    } else {
      await db.insert(favorites).values({ sessionId: sid, productId });
      active = true;
    }
    const rows = await db.select().from(favorites).where(eq(favorites.sessionId, sid));
    return apiJson({ ids: rows.map((r) => r.productId), active }, 200, sid, isNew);
  } catch (e) {
    console.error("favorites", e);
    return NextResponse.json({ error: "Favoriler güncellenemedi." }, { status: 500 });
  }
}
