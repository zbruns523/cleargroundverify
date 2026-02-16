"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const qs = useSearchParams();
  const next = qs.get("next") || "/account";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setBusy(true);

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (res.ok) {
      window.location.href = next; // full reload for cookie visibility
      return;
    }

    const data = await res.json().catch(() => ({}));
    setErr(data?.error || "Login failed");
    setBusy(false);
  }

  return (
    <section className="mx-auto max-w-md space-y-4">
      <h1 className="text-2xl font-bold">Sign in</h1>

      <form onSubmit={submit} className="grid gap-3">
        <input
          className="rounded-xl border px-4 py-3"
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          required
        />
        <input
          className="rounded-xl border px-4 py-3"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />

        {err && <div className="text-sm text-red-600">{err}</div>}

        <button
          type="submit"
          disabled={busy}
          className="inline-flex items-center justify-center rounded-lg bg-brand-500 px-4 py-3 text-white transition-colors hover:bg-brand-600 disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-brand-300 focus:ring-offset-2"
        >
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <p className="text-sm">
        No account?{" "}
        <a
          className="underline underline-offset-2 text-brand-600 hover:text-brand-700"
          href={`/signup?next=${encodeURIComponent(next)}`}
        >
          Create one
        </a>
      </p>
    </section>
  );
}