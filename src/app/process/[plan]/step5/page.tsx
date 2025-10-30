"use client";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { saveWizard } from "@/lib/wizard";

export default function Step5() {
  const { plan } = useParams<{ plan: string }>();
  const router = useRouter();
  const [ssn, setSsn] = useState("");

  function next() {
    saveWizard({ ssn });
    router.push(`/process/${plan}/step6`);
  }

  return (
    <section className="max-w-lg mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Applicant SSN</h1>
      <input
        type="text"
        className="w-full rounded-xl border border-zinc-300 px-4 py-3"
        value={ssn}
        onChange={(e) => setSsn(e.target.value)}
        placeholder="Enter applicant SSN"
      />
      <button
        onClick={next}
        disabled={!ssn}
        className="rounded-xl bg-black text-white px-4 py-3"
      >
        Next
      </button>
    </section>
  );
}