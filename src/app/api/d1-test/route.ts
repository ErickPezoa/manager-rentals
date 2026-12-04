import { NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";

export async function GET() {
  try {
    const { env } = await getCloudflareContext({
      async: true,
    });

    const result = await env.manager_rentals_db
      .prepare("SELECT name FROM sqlite_master WHERE type='table'")
      .all();

    return NextResponse.json({
      success: true,
      tables: result.results,
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: String(error),
    });
  }
}