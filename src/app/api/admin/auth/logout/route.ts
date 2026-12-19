import { clearAdminSession } from "@/lib/server";
import { NextResponse } from "next/server";

export async function POST() {
  return clearAdminSession(NextResponse.json({ ok: true }));
}
