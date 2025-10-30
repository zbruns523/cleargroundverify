"use client";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { loadWizard, saveWizard } from "@/lib/wizard";

export default function Step1() {
  const { plan } = useParams<{ plan: string }>();
  const router = useRouter();
  const [purpose, setPurpose] = useState("");

  useEffect(() => { saveWizard({ plan }); }, [plan]);

  function next() {
    saveWizard({ purpose });
    router.push(`/process/${plan}/step2`);
  }

  return (
    <section className="max-w-lg mx-auto space-y-6">
      <h1 className="text-2xl font-bold">What is this background check for?</h1>
      <input
        className="w-full rounded-xl border border-zinc-300 px-4 py-3"
        placeholder="e.g. Tenant screening"
        value={purpose}
        onChange={(e) => setPurpose(e.target.value)}
      />
      <button onClick={next} disabled={!purpose} className="inline-flex items-center justify-center rounded-xl bg-black px-4 py-3 text-white">
        Next
      </button>
    </section>
  );
}