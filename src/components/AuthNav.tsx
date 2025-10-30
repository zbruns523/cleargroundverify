"use client";
import { useEffect, useState } from "react";

type Me = { user: { email: string; name?: string | null } };

export default function AuthNav() {
  const [me, setMe] = useState<Me["user"] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
const res = await fetch("/api/auth/me", { method: "GET", cache: "no-store" });

        if (res.ok) {
          const data: Me = await res.json();
          if (alive) setMe(data.user);
        } else {
          if (alive) setMe(null);
        }
      } catch {
        if (alive) setMe(null);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, []);

  async function signOut() {
    await fetch("/api/auth/logout", { method: "POST" });
    // hard-refresh to reflect signed-out state everywhere
    window.location.href = "/";
  }

  if (loading) {
    return <div className="text-sm text-zinc-500">…</div>;
  }

  if (!me) {
    return (
      <div className="flex items-center gap-3">
        <a
          href="/login"
          className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition border border-zinc-300/70 hover:bg-zinc-100/70"
        >
          Sign in
        </a>
        <a
          href="/signup"
          className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition bg-black text-white hover:bg-zinc-800"
        >
          Sign up
        </a>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <a
        href="/account"
        className="inline-flex items-center justify-center rounded-xl px-3 py-2 text-sm font-medium transition border border-zinc-300/70 hover:bg-zinc-100/70"
        aria-label="Account"
        title={me.email}
      >
        {me.name ? me.name : me.email}
      </a>
      <button
        onClick={signOut}
        className="inline-flex items-center justify-center rounded-xl px-3 py-2 text-sm font-medium transition bg-black text-white hover:bg-zinc-800"
      >
        Sign out
      </button>
    </div>
  );
}