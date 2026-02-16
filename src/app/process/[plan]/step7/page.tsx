"use client";
import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { saveWizard, loadWizard } from "@/lib/wizard";

export default function Step7() {
  const { plan } = useParams<{ plan: string }>();
  const router = useRouter();
  const [email, setEmail] = useState("");

  // Optional: prefill if user goes back/forward
  useEffect(() => {
    const w = loadWizard();
    if (w?.applicantEmail) setEmail(w.applicantEmail);
  }, []);

  function next() {
    if (!email) return;
    saveWizard({ applicantEmail: email });
    router.push(`/process/${plan}/confirm`);
  }

  return (
    <section className="max-w-lg mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Applicant Email</h1>
      <input
        type="email"
        className="w-full rounded-xl border border-zinc-300 px-4 py-3"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter applicant email"
      />
      <button
        onClick={next}
        disabled={!email}
        className="rounded-xl bg-black text-white px-4 py-3"
      >
        Continue
      </button>
    </section>
  );
}