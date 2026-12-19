import { clearSession } from "@/lib/server";
import { NextResponse } from "next/server";

export async function POST() {
  return clearSession(NextResponse.json({ ok: true }));
}
