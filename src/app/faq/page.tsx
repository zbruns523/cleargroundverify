export default function FAQPage() {
  const faqs = [
    { q: "How fast are results?", a: "Watchlists are instant; court/eviction data vary by jurisdiction (same-day to ~3 business days)." },
    { q: "Do I need an account?", a: "No — you can check out as a guest; results are emailed securely." },
    { q: "Is credit included?", a: "Choose a plan with Credit to receive a summary with score and relevant tradelines." },
    { q: "Can I use this for employment?", a: "This site is optimized for tenant screening. Employment screening may require additional steps." }
  ];
  return (
    <section>
      <h1 className="text-3xl font-bold">FAQ</h1>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        {faqs.map((f, i) => (
          <div key={i} className="rounded-2xl border bg-white p-6 shadow-sm">
            <div className="font-semibold">{f.q}</div>
            <p className="mt-2 text-sm text-zinc-600">{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}