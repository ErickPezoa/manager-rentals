import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "manager-rentals",
    timestamp: new Date().toISOString(),
  });
}