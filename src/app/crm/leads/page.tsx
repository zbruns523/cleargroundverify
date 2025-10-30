"use client";
import { useEffect, useState } from "react";

type Reviewer = {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  plan?: string | null;
  status: "NEW" | "QUALIFIED" | "IN_PROGRESS" | "WON" | "LOST";
  createdAt: string;
};

export default function ReviewersPage() {
  const [reviewers, setReviewers] = useState<Reviewer[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    plan: "",
  });

  async function load() {
    setLoading(true);
    const res = await fetch("/api/leads");
    if (res.ok) setReviewers(await res.json());
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setForm({ name: "", email: "", phone: "", plan: "" });
      load();
    } else {
      alert("Error creating reviewer");
    }
  }

  return (
    <section className="space-y-8">
      <h1 className="text-3xl font-bold tracking-tight">Reviewers</h1>

      {/* Add reviewer form */}
      <form
        onSubmit={onSubmit}
        className="grid gap-3 rounded-2xl border border-zinc-200/70 bg-white/80 p-6 shadow-sm backdrop-blur max-w-2xl"
      >
        <div className="grid gap-2 md:grid-cols-2">
          <input
            className="rounded-xl border border-zinc-300 px-4 py-3"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          />
          <input
            className="rounded-xl border border-zinc-300 px-4 py-3"
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          />
          <input
            className="rounded-xl border border-zinc-300 px-4 py-3"
            placeholder="Phone (optional)"
            value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
          />
          <select
            className="rounded-xl border border-zinc-300 px-4 py-3"
            value={form.plan}
            onChange={(e) => setForm((f) => ({ ...f, plan: e.target.value }))}
          >
            <option value="">Plan (optional)</option>
            <option>Standard</option>
            <option>Standard + Credit</option>
            <option>Comprehensive</option>
            <option>Comprehensive + Assets/Income</option>
          </select>
        </div>
        <button className="rounded-xl bg-black text-white px-5 py-3 hover:bg-zinc-800 w-fit">
          Add reviewer
        </button>
      </form>

      {/* Reviewer list */}
      <div className="grid gap-3">
        {loading ? (
          <div className="text-zinc-600">Loading…</div>
        ) : reviewers.length === 0 ? (
          <div className="text-zinc-600">No reviewers yet.</div>
        ) : (
          reviewers.map((r) => (
            <div
              key={r.id}
              className="rounded-2xl border border-zinc-200/70 bg-white/80 p-5 shadow-sm backdrop-blur flex items-center justify-between"
            >
              <div>
                <div className="font-semibold">
                  {r.name} <span className="text-zinc-500">· {r.email}</span>
                </div>
                <div className="text-sm text-zinc-600">
                  {r.phone || "No phone"} · {r.plan || "No plan"} · {r.status}
                </div>
              </div>
              <span className="text-xs text-zinc-500">
                {new Date(r.createdAt).toLocaleString()}
              </span>
            </div>
          ))
        )}
      </div>
    </section>
  );
}