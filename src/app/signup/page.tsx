"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function SignupPage() {
  const qs = useSearchParams();
  const next = qs.get("next") || "/account";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setBusy(true);

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    if (res.ok) {
      window.location.href = next; // full-page redirect so middleware sees cookie
      return;
    }

    const data = await res.json().catch(() => ({}));
    setErr(data?.error || "Sign up failed");
    setBusy(false);
  }

  return (
    <section className="mx-auto max-w-md space-y-4">
      <h1 className="text-2xl font-bold">Create your reviewer account</h1>
      <form onSubmit={submit} className="grid gap-3">
        <input
          className="rounded-xl border px-4 py-3"
          placeholder="Name (optional)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
        />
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
          placeholder="Password (min 6 chars)"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="new-password"
          required
          minLength={6}
        />
        {err && <div className="text-sm text-red-600">{err}</div>}

        <button
          type="submit"
          disabled={busy}
          className="inline-flex items-center justify-center rounded-lg bg-brand-500 px-4 py-3 text-white transition-colors hover:bg-brand-600 disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-brand-300 focus:ring-offset-2"
        >
          {busy ? "Creating…" : "Create account"}
        </button>
      </form>

      <p className="text-sm">
        Already have an account?{" "}
        <a className="underline underline-offset-2 text-brand-600 hover:text-brand-700" href={`/login?next=${encodeURIComponent(next)}`}>
          Sign in
        </a>
      </p>
    </section>
  );
}