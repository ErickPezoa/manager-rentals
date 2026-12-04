import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email: string;
      firstName: string;
      lastName: string;
      password: string;
    };

    const {
      email,
      firstName,
      lastName,
      password,
    } = body;

    const passwordHash = await bcrypt.hash(
      password,
      10
    );

    const id = randomUUID();

    const { env } = await getCloudflareContext({
      async: true,
    });

    await env.manager_rentals_db
      .prepare(
        `
        INSERT INTO users (
          id,
          email,
          role,
          first_name,
          last_name,
          password_hash
        )
        VALUES (?, ?, ?, ?, ?, ?)
        `
      )
      .bind(
        id,
        email,
        "LANDLORD",
        firstName,
        lastName,
        passwordHash
      )
      .run();

    return NextResponse.json({
      success: true,
      id,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to create account",
      },
      {
        status: 500,
      }
    );
  }
}