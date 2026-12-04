"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setMessage("Signing in...");

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = (await response.json()) as {
        success: boolean;
        user?: {
          id: string;
          email: string;
          role: string;
        };
        message?: string;
      };

      if (data.success) {
        setMessage(
          `Welcome ${data.user?.email}`
        );
      } else {
        setMessage(
          data.message ??
            "Invalid email or password"
        );
      }
    } catch (error) {
      console.error(error);
      setMessage(
        "An unexpected error occurred."
      );
    }
  }

  return (
    <main className="max-w-md mx-auto mt-20">
      <h1 className="text-3xl font-bold mb-6">
        Sign In
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <input
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          placeholder="Email"
          type="email"
          className="w-full border p-2 rounded"
          required
        />

        <input
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          placeholder="Password"
          type="password"
          className="w-full border p-2 rounded"
          required
        />

        <button
          type="submit"
          className="w-full p-2 rounded bg-blue-600 text-white"
        >
          Login
        </button>
      </form>

      {message && (
        <p className="mt-4">{message}</p>
      )}
    </main>
  );
}