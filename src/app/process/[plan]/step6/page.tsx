"use client";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { saveWizard } from "@/lib/wizard";

export default function Step6() {
  const { plan } = useParams<{ plan: string }>();
  const router = useRouter();
  const [address, setAddress] = useState("");

  function next() {
    saveWizard({ address });
    router.push(`/process/${plan}/step7`);
  }

  return (
    <section className="max-w-lg mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Applicant Address</h1>
      <textarea
        className="w-full rounded-xl border border-zinc-300 px-4 py-3"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder="Street, City, State, ZIP"
        rows={3}
      />
      <button
        onClick={next}
        disabled={!address}
        className="rounded-xl bg-black text-white px-4 py-3"
      >
        Next
      </button>
    </section>
  );
}