import Link from "next/link";

export default function PricingPage() {
  const plans = [
    { id: "standard", name: "Standard", price: "$19.95", blurb: "Great for basic tenant checks." },
    { id: "credit", name: "Standard + Credit", price: "$24.95", blurb: "Add credit score & public records." },
    { id: "comprehensive", name: "Comprehensive", price: "$32.95", blurb: "Our most popular bundle." },
    { id: "complete", name: "Comprehensive + Assets/Income", price: "$39.95", blurb: "Financial picture included." },
  ];

  return (
    <section>
      <h1 className="text-3xl font-bold tracking-tight">Pricing</h1>
      <p className="mt-2 text-zinc-600">
        Simple, transparent pricing. Pay once per report—no subscriptions.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {plans.map((p) => (
          <div
            key={p.id}
            className="rounded-2xl border border-zinc-200/70 bg-white/80 p-6 shadow-sm backdrop-blur transition hover:shadow-md"
          >
            <div className="text-lg font-semibold">{p.name}</div>
            <div className="mt-1 text-3xl font-bold">{p.price}</div>
            <p className="mt-1 text-sm text-zinc-600">{p.blurb}</p>

            {/* Light Blue Button */}
            <Link
              href={`/process/${p.id}/step1`}
              className="mt-5 inline-flex w-full items-center justify-center rounded-lg 
                         bg-brand-300 text-zinc-900 px-4 py-3 text-sm font-medium shadow-sm 
                         transition-colors hover:bg-brand-400 
                         focus:outline-none focus:ring-2 focus:ring-brand-300 focus:ring-offset-2"
            >
              Start {p.name}
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-zinc-200/70 bg-white/80 p-6 shadow-sm backdrop-blur">
        <div className="font-semibold">Compliance note</div>
        <p className="mt-2 text-sm text-zinc-700">
          If reports are used for tenant eligibility decisions, follow applicable laws (e.g., FCRA where applicable): 
          provide disclosure, obtain written consent, and follow adverse-action procedures.
        </p>
      </div>
    </section>
  );
}