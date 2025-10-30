"use client";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { saveWizard } from "@/lib/wizard";

export default function Step2() {
  const { plan } = useParams<{ plan: string }>();
  const router = useRouter();
  const [payer, setPayer] = useState<"reviewer" | "applicant" | "">("");

  async function next() {
    if (!payer) return;

    // 🧩 If reviewer is paying, ensure they're signed in
    if (payer === "reviewer") {
      const res = await fetch("/api/auth/me", { method: "GET" });
      if (res.status === 401) {
        // Not signed in — redirect to login with "next" query so they come back here
        router.push(`/login?next=${encodeURIComponent(`/process/${plan}/step2`)}`);
        return;
      }
    }

    // Save current step info locally
    saveWizard({ payer });

    // Route logic
    if (payer === "applicant") {
      router.push(`/process/${plan}/invite`);
    } else {
      router.push(`/process/${plan}/step3`);
    }
  }

  return (
    <section className="max-w-lg mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Who’s paying?</h1>
      <div className="flex flex-col gap-3">
        <button
          className={`rounded-xl border px-4 py-3 ${
            payer === "reviewer" ? "bg-black text-white" : ""
          }`}
          onClick={() => setPayer("reviewer")}
        >
          Reviewer
        </button>
        <button
          className={`rounded-xl border px-4 py-3 ${
            payer === "applicant" ? "bg-black text-white" : ""
          }`}
          onClick={() => setPayer("applicant")}
        >
          Applicant
        </button>
      </div>

      <button
        onClick={next}
        disabled={!payer}
        className="inline-flex items-center justify-center rounded-xl bg-black px-4 py-3 text-white"
      >
        Next
      </button>
    </section>
  );
}