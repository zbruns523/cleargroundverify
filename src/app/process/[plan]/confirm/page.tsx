"use client";
import { useEffect, useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { loadWizard, clearWizard } from "@/lib/wizard";

type WizardData = {
  plan?: string;
  purpose?: string;
  payer?: "reviewer" | "applicant";
  fullName?: string;
  dob?: string;
  ssn?: string;
  address?: string;
  email?: string;            // earlier steps may have used `email` for applicant
  applicantEmail?: string;   // Step 7 saves here now
  reviewerEmail?: string;    // if you captured reviewer email anywhere
};

export default function ConfirmPage() {
  const { plan } = useParams<{ plan: string }>();
  const router = useRouter();
  const [w, setW] = useState<WizardData>({});
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    const data = loadWizard() as WizardData;
    // Ensure the plan in URL is reflected
    if (plan && !data.plan) data.plan = String(plan);
    setW(data);
  }, [plan]);

  const summary = useMemo(() => {
    if (!w) return [];
    return [
      ["Plan", w.plan ?? "—"],
      ["Purpose", w.purpose ?? "—"],
      ["Payer", w.payer ?? "—"],
      ["Applicant Name", w.fullName ?? "—"],
      ["Date of Birth", w.dob ? "Provided" : "—"], // don’t show raw
      ["SSN", w.ssn ? `***-**-${w.ssn.slice(-4)}` : "—"],
      ["Applicant Email", w.applicantEmail ?? w.email ?? "—"],
      ["Address", w.address ?? "—"],
    ];
  }, [w]);

  async function submit() {
    try {
      setBusy(true);
      setErr(null);

      // Build safe + sensitive as discussed
      const safeForDB = {
        plan: w.plan,
        purpose: w.purpose,
        payer: w.payer,
        applicantName: w.fullName,
        applicantEmail: w.applicantEmail ?? w.email,
        applicantAddress: w.address,
        applicantLast4: w.ssn ? w.ssn.slice(-4) : null,
        reviewerEmail: w.reviewerEmail, // if you captured it elsewhere
      };

      const sensitiveForVendor = {
        fullName: w.fullName!,
        dob: w.dob!,
        ssn: w.ssn!,
        address: w.address!,
        email: w.applicantEmail ?? w.email!,
        purpose: w.purpose,
        plan: w.plan,
      };

      // Basic client-side guard (don’t send if critical fields missing)
      const missing: string[] = [];
      if (!sensitiveForVendor.fullName) missing.push("full name");
      if (!sensitiveForVendor.dob) missing.push("date of birth");
      if (!sensitiveForVendor.ssn) missing.push("SSN");
      if (!sensitiveForVendor.address) missing.push("address");
      if (!sensitiveForVendor.email) missing.push("applicant email");

      if (missing.length) {
        setErr(`Missing required fields: ${missing.join(", ")}`);
        setBusy(false);
        return;
      }

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ safeForDB, sensitiveForVendor }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || `Submit failed (${res.status})`);
      }

      clearWizard();
      router.push("/account");
    } catch (e: any) {
      setErr(e?.message || "Submission failed");
      setBusy(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Confirm & Submit</h1>

      {err && (
        <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
          {err}
        </div>
      )}

      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <div className="text-sm text-zinc-600 mb-4">
          Please review the details below. Sensitive values (DOB, SSN) are
          forwarded securely to the vendor and are <b>not</b> stored in our database.
        </div>
        <table className="w-full text-sm">
          <tbody>
            {summary.map(([k, v]) => (
              <tr key={k} className="border-b last:border-0">
                <td className="py-2 pr-4 font-medium w-48">{k}</td>
                <td className="py-2">{String(v)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={submit}
          disabled={busy}
          className="rounded-xl bg-black text-white px-5 py-3"
        >
          {busy ? "Submitting…" : "Submit order"}
        </button>
        <button
          onClick={() => history.back()}
          className="rounded-xl border px-5 py-3"
        >
          Back
        </button>
      </div>
    </div>
  );
}