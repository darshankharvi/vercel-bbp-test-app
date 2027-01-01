import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    route: "ping",
    canaryConfigured: Boolean(process.env.CANARY_MARKER),
    timestamp: new Date().toISOString(),
  });
}
