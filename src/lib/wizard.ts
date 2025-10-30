export type WizardData = {
  plan: string;
  purpose?: string;
  payer?: "reviewer" | "applicant";
  fullName?: string;
  dob?: string;
  ssn?: string;            // never store long term in DB
  address?: string;
  email?: string;          // legacy: sometimes used as applicant email
  reviewerEmail?: string;  // who gets results
  applicantEmail?: string; // where to send invite / notifications
};

const KEY = "cgv_wizard"; // <- keep this consistent everywhere

export function loadWizard(): WizardData {
  if (typeof window === "undefined") return { plan: "" };
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as WizardData) : { plan: "" };
    // guarantee plan exists (some steps rely on it)
return { ...parsed, plan: parsed.plan ?? "" };
  } catch {
    return { plan: "" };
  }
}

export function saveWizard(patch: Partial<WizardData>) {
  const curr = loadWizard();
  const next = { ...curr, ...patch };
  if (typeof window !== "undefined") {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  }
  return next;
}

export function clearWizard() {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(KEY);
  }
}

/* ---------- UI helpers ---------- */

export function maskSSN(ssn?: string) {
  if (!ssn || ssn.length < 4) return "—";
  return `***-**-${ssn.slice(-4)}`;
}

/* ---------- Validation helper ---------- */

export function requiredMissing(
  w: WizardData,
  fields: (keyof WizardData)[]
): string[] {
  const missing: string[] = [];
  for (const f of fields) {
    const v = w[f];
    if (v === undefined || v === null || String(v).trim() === "") {
      missing.push(String(f));
    }
  }
  return missing;
}

/* ---------- Builders for submit ---------- */

export function buildSafeForDB(w: WizardData) {
  return {
    plan: w.plan,
    purpose: w.purpose,
    payer: w.payer,
    applicantName: w.fullName,
    applicantEmail: w.applicantEmail ?? w.email,
    applicantAddress: w.address,
    applicantLast4: w.ssn ? w.ssn.slice(-4) : null,
    reviewerEmail: w.reviewerEmail,
  };
}

export function buildSensitiveForVendor(w: WizardData) {
  return {
    fullName: w.fullName!,
    dob: w.dob!,
    ssn: w.ssn!,
    address: w.address!,
    email: w.applicantEmail ?? w.email!,
    purpose: w.purpose,
    plan: w.plan,
  };
}
