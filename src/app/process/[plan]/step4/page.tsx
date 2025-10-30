"use client";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { saveWizard } from "@/lib/wizard";

export default function Step4() {
  const { plan } = useParams<{ plan: string }>();
  const router = useRouter();
  const [dob, setDob] = useState("");

  function next() {
    saveWizard({ dob });
    router.push(`/process/${plan}/step5`);
  }

  return (
    <section className="max-w-lg mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Applicant Date of Birth</h1>
      <input
        type="date"
        className="w-full rounded-xl border border-zinc-300 px-4 py-3"
        value={dob}
        onChange={(e) => setDob(e.target.value)}
      />
      <button
        onClick={next}
        disabled={!dob}
        className="rounded-xl bg-black text-white px-4 py-3"
      >
        Next
      </button>
    </section>
  );
}
