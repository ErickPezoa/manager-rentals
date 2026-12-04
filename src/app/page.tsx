import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <h1 className="text-5xl font-bold mb-4">
        ManagerRentals
      </h1>

      <p className="text-xl text-gray-600 mb-8">
        Property Management Made Simple
      </p>

      <div className="flex gap-4">
        <Link
          href="/register"
          className="px-6 py-3 rounded bg-blue-600 text-white"
        >
          Create Account
        </Link>

        <Link
          href="/login"
          className="px-6 py-3 rounded border"
        >
          Sign In
        </Link>
      </div>
    </main>
  );
}