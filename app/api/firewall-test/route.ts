import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    route: "firewall-test",
    note: "Configure a Vercel Firewall deny rule on /api/firewall-test in Project Settings.",
  });
}
