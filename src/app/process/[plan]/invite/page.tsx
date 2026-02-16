"use client";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { saveWizard } from "@/lib/wizard";

export default function Invite() {
  const { plan } = useParams<{ plan: string }>();
  const router = useRouter();
  const [applicantEmail, setApplicantEmail] = useState("");
  const [reviewerEmail, setReviewerEmail] = useState("");

  async function sendInvite() {
    saveWizard({ applicantEmail, reviewerEmail });
    // optional email via API (uses SENDGRID if configured)
    await fetch("/api/notify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "applicant_invite",
        plan,
        applicantEmail,
        reviewerEmail,
        link: `${window.location.origin}/process/${plan}/step3`, // applicant enters info directly
      }),
    }).catch(() => {});
    router.push("/how-it-works"); // friendly confirmation page
  }

  return (
    <section className="max-w-lg mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Invite applicant to pay & fill form</h1>
      <input className="w-full rounded-xl border border-zinc-300 px-4 py-3" placeholder="Applicant email"
             value={applicantEmail} onChange={(e)=>setApplicantEmail(e.target.value)} />
      <input className="w-full rounded-xl border border-zinc-300 px-4 py-3" placeholder="Your email (reviewer)"
             value={reviewerEmail} onChange={(e)=>setReviewerEmail(e.target.value)} />
      <button onClick={sendInvite} disabled={!applicantEmail || !reviewerEmail}
        className="inline-flex items-center justify-center rounded-xl bg-black px-4 py-3 text-white">
        Send invite
      </button>
    </section>
  );
}
