"use client";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { saveWizard } from "@/lib/wizard";

export default function Step3() {
  const { plan } = useParams<{ plan: string }>();
  const router = useRouter();
  const [fullName, setFullName] = useState("");

  function next() {
    saveWizard({ fullName });
    router.push(`/process/${plan}/step4`);
  }

  return (
    <section className="max-w-lg mx-auto space-y-6">
      {/* Updated label text */}
      <h1 className="text-2xl font-bold">Full Name of Applicant</h1>
      
      {/* Added a placeholder for clarity */}
      <input
        className="w-full rounded-xl border border-zinc-300 px-4 py-3"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        placeholder="Enter full name of applicant"
      />
      
      <button
        onClick={next}
        disabled={!fullName}
        className="rounded-xl bg-black text-white px-4 py-3"
      >
        Next
      </button>
    </section>
  );
}