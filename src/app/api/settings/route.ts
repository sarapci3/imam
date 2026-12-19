import { NextResponse } from "next/server";
import { ensureSeeded, getSettings } from "@/lib/server";

export async function GET() {
  await ensureSeeded();
  const settings = await getSettings();
  return NextResponse.json({ settings });
}
