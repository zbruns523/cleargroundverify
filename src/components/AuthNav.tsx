"use client";
import { useEffect, useState } from "react";

type Me = { user: { email: string; name?: string | null } };

const baseBtn =
  "inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition " +
  "focus:outline-none focus:ring-2 focus:ring-brand-300 focus:ring-offset-2";
const outlineBtn =
  "border border-brand-300 text-brand-700 hover:bg-brand-50";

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
    return () => {
      alive = false;
    };
  }, []);

  async function signOut() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/";
  }

  if (loading) return <div className="text-sm text-zinc-500">…</div>;

  if (!me) {
    return (
      <div className="flex items-center gap-3">
        <a href="/login" className={`${baseBtn} ${outlineBtn}`}>Sign in</a>
        <a href="/signup" className={`${baseBtn} ${outlineBtn}`}>Sign up</a>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <a
        href="/account"
        className={`${baseBtn} ${outlineBtn}`}
        aria-label="Account"
        title={me.email}
      >
        {me.name ? me.name : me.email}
      </a>
      <button onClick={signOut} className={`${baseBtn} ${outlineBtn}`}>
        Sign out
      </button>
    </div>
  );
}