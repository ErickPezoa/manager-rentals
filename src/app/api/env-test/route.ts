import { NextResponse } from "next/server";

export async function GET() {
  try {
    return NextResponse.json({
      hasCloudflare: !!process.env.NEXTJS_ENV,
      environment: process.env.NEXTJS_ENV ?? "not-found",
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: String(error),
    });
  }
}