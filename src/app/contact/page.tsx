"use client";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");
  const [confirmed, setConfirmed] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setStatus("idle");
    setConfirmed(false);

    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (r.ok) {
        const data = await r.json().catch(() => ({}));
        setConfirmed(Boolean(data?.confirmationSent));
        setForm({ name: "", email: "", message: "" });
        setStatus("ok");
      } else {
        setStatus("err");
      }
    } catch {
      setStatus("err");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section>
      <h1 className="text-3xl font-bold">Contact</h1>
      <p className="mt-2 text-zinc-600">
        Questions? Send us a message and we’ll get back within 1 business day.
      </p>

      {/* Form section */}
      <form onSubmit={handleSubmit} className="mt-6 grid gap-4 max-w-xl">
        <input
          className="rounded-xl border border-zinc-300 px-4 py-3"
          placeholder="Your name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          className="rounded-xl border border-zinc-300 px-4 py-3"
          type="email"
          placeholder="Your email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <textarea
          className="rounded-xl border border-zinc-300 px-4 py-3"
          rows={5}
          placeholder="How can we help?"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          required
        />

        {/* ✅ Submit Button */}
        <button
          type="submit"
          disabled={busy}
          className="inline-flex items-center justify-center rounded-xl bg-brand-500 text-white px-5 py-3 w-fit hover:bg-brand-600 disabled:opacity-50"
        >
          {busy ? "Sending…" : "Submit"}
        </button>

        {/* ✅ Confirmation Messages */}
        {status === "ok" && (
          <div className="text-sm text-green-700 mt-2">
            ✅ Thanks — your message has been sent!
            {confirmed && " Please check your email for confirmation."}
          </div>
        )}
        {status === "err" && (
          <div className="text-sm text-red-600 mt-2">
            ❌ Sorry, something went wrong. Please try again.
          </div>
        )}
      </form>

      <p className="mt-4 text-sm text-zinc-600">
        Or email us at{" "}
        <a className="underline" href="mailto:support@cleargroundverify.com">
          support@cleargroundverify.com
        </a>
      </p>
    </section>
  );
}