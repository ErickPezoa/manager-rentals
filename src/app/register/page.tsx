"use client";

import { useState } from "react";

export default function RegisterPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setMessage("Creating account...");

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          password,
        }),
      });

      const data = (await response.json()) as {
        success: boolean;
        id?: string;
      };

      if (data.success) {
        setMessage("Account created successfully!");

        setFirstName("");
        setLastName("");
        setEmail("");
        setPassword("");
      } else {
        setMessage("Unable to create account.");
      }
    } catch (error) {
      console.error(error);
      setMessage("An unexpected error occurred.");
    }
  }

  return (
    <main className="max-w-md mx-auto mt-20">
      <h1 className="text-3xl font-bold mb-6">
        Create Account
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <input
          value={firstName}
          onChange={(e) =>
            setFirstName(e.target.value)
          }
          placeholder="First Name"
          className="w-full border p-2 rounded"
          required
        />

        <input
          value={lastName}
          onChange={(e) =>
            setLastName(e.target.value)
          }
          placeholder="Last Name"
          className="w-full border p-2 rounded"
          required
        />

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
          Create Account
        </button>
      </form>

      {message && (
        <p className="mt-4">{message}</p>
      )}
    </main>
  );
}