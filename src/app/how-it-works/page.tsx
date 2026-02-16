export default function HowItWorksPage() {
  const steps = [
    { n: "1", t: "Choose a plan", d: "Pick Standard, Credit, Comprehensive, or Complete+." },
    { n: "2", t: "Enter details", d: "Provide applicant info and consent (we guide you)." },
    { n: "3", t: "Secure checkout", d: "Pay safely via Stripe. No hidden fees." },
    { n: "4", t: "Get results", d: "We email a secure link to your report." }
  ];
  return (
    <section>
      <h1 className="text-3xl font-bold">How it works</h1>
      <p className="mt-2 text-zinc-600">From checkout to results in a few simple steps.</p>

      <ol className="mt-6 grid gap-6 text-sm md:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <li key={s.n} className="rounded-2xl border bg-white p-6 shadow-sm">
            <div className="text-3xl font-bold">{s.n}</div>
            <div className="mt-2 font-semibold">{s.t}</div>
            <p className="mt-1 text-zinc-600">{s.d}</p>
          </li>
        ))}
      </ol>

      <div className="mt-8 rounded-2xl border bg-zinc-50 p-6">
        <div className="font-semibold">Compliance reminder</div>
        <p className="mt-2 text-sm text-zinc-700">
          If you use reports for tenant eligibility decisions, follow applicable laws (including FCRA where applicable): provide
          disclosure, obtain written consent, and follow adverse-action procedures.
        </p>
      </div>
    </section>
  );
}
