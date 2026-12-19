import { NextResponse } from "next/server";
import { ensureSeeded, getCurrentAdmin } from "@/lib/server";

export async function GET(request: Request) {
  await ensureSeeded();
  const admin = await getCurrentAdmin(request);
  if (!admin) return NextResponse.json({ error: "Yönetici girişi gerekli." }, { status: 401 });
  return NextResponse.json({ admin });
}
