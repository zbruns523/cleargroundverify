// src/app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-16">
      {/* HERO */}
      <section className="pt-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-3xl bg-white/70 ring-1 ring-zinc-200/70 backdrop-blur">
            <div className="grid gap-10 p-8 md:grid-cols-2 md:p-12 lg:p-16 items-center">
              {/* Left copy */}
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-zinc-600 ring-1 ring-zinc-200/70">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Fast, modern background checks
                </span>

                <h1 className="mt-4 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
                  Your background checks,
                  <br />
                  clear and verified.
                </h1>

                <p className="mt-4 max-w-xl text-zinc-700">
                  Tenant &amp; broker screening you can trust. Clean UX, transparent
                  pricing, and secure delivery—without the enterprise headache.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  {/* Light-blue primary CTA */}
                  <Link
                    href="/pricing"
                    className="inline-flex items-center justify-center rounded-lg bg-brand-300 text-zinc-900 px-4 py-2.5 text-sm font-medium shadow-sm transition-colors hover:bg-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-300 focus:ring-offset-2"
                  >
                    Get started
                  </Link>

                  <Link
                    href="/how-it-works"
                    className="inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium text-zinc-800 ring-1 ring-zinc-300 hover:bg-zinc-50"
                  >
                    See how it works
                  </Link>
                </div>

                {/* tiny trust row */}
                <div className="mt-6 flex items-center gap-3 text-sm text-zinc-600">
                  <div className="flex items-center gap-1">
                    <span className="inline-block h-3 w-3 rounded-full bg-zinc-300" />
                    <span className="inline-block h-3 w-3 rounded-full bg-zinc-300" />
                    <span className="inline-block h-3 w-3 rounded-full bg-zinc-300" />
                  </div>
                  <span>1–3 day court records · instant watchlists · secure email links</span>
                </div>
              </div>

              {/* Right demo card */}
              <div className="mx-auto w-full max-w-md">
                <div className="rounded-2xl border border-zinc-200/70 bg-white/90 p-4 shadow-sm ring-1 ring-inset ring-white/40">
                  {/* fake card header */}
                  <div className="mb-4 flex items-center justify-between">
                    <div className="h-2 w-24 rounded-full bg-zinc-200" />
                    <div className="h-2 w-10 rounded-full bg-zinc-200" />
                  </div>

                  {/* rows */}
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-center justify-between rounded-lg border border-zinc-200/70 bg-white px-3 py-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />
                        <span className="text-zinc-800">Identity</span>
                      </div>
                      <span className="text-zinc-500">Verified</span>
                    </li>
                    <li className="flex items-center justify-between rounded-lg border border-zinc-200/70 bg-white px-3 py-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />
                        <span className="text-zinc-800">Watchlists</span>
                      </div>
                      <span className="text-zinc-500">Clear</span>
                    </li>
                    <li className="flex items-center justify-between rounded-lg border border-zinc-200/70 bg-white px-3 py-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-block h-2.5 w-2.5 rounded-full bg-zinc-400" />
                        <span className="text-zinc-800">Evictions</span>
                      </div>
                      <span className="text-zinc-500">None found</span>
                    </li>
                    <li className="flex items-center justify-between rounded-lg border border-zinc-200/70 bg-white px-3 py-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />
                        <span className="text-zinc-800">Credit (summary)</span>
                      </div>
                      <span className="text-zinc-500">Good (688)</span>
                    </li>
                  </ul>

                  <div className="mt-4 flex items-center justify-between text-sm">
                    <Link href="/pricing" className="text-zinc-800 hover:text-brand-600">
                      Run a report
                    </Link>
                    <Link href="/how-it-works" className="text-zinc-800 hover:text-brand-600">
                      Learn more
                    </Link>
                  </div>
                </div>

                <p className="mt-3 text-center text-xs text-zinc-500">
                  Example for illustration. Actual details vary by plan/jurisdiction.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT SUMMARY (more info, no emojis) */}
      <section className="pb-4">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-zinc-200/70 bg-white/80 p-6 shadow-sm backdrop-blur">
              <h3 className="font-semibold">Fast &amp; accurate</h3>
              <p className="mt-1 text-sm text-zinc-700">
                Instant sanctions/watchlists plus smart court retrieval. Most results same-day to 3 business days.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200/70 bg-white/80 p-6 shadow-sm backdrop-blur">
              <h3 className="font-semibold">Private by design</h3>
              <p className="mt-1 text-sm text-zinc-700">
                We store only the minimum needed for reporting and audit. Sensitive PII is sent securely to vendors and not kept long-term.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200/70 bg-white/80 p-6 shadow-sm backdrop-blur">
              <h3 className="font-semibold">Simple pricing</h3>
              <p className="mt-1 text-sm text-zinc-700">
                Pay per report. No subscriptions. No surprise fees.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT'S INCLUDED */}
      <section className="pb-2">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-2xl border border-zinc-200/70 bg-white/80 p-6 shadow-sm backdrop-blur">
            <h2 className="text-xl font-semibold">What’s included</h2>
            <div className="mt-3 grid gap-4 md:grid-cols-2 lg:grid-cols-3 text-sm text-zinc-700">
              <div>
                <div className="font-medium text-zinc-900">Identity &amp; fraud signals</div>
                <p className="mt-1">Name/DOB/SSN match checks, known-fraud, and watchlist screening.</p>
              </div>
              <div>
                <div className="font-medium text-zinc-900">Public &amp; court records</div>
                <p className="mt-1">National indices plus county courts where required; eviction search on supported plans.</p>
              </div>
              <div>
                <div className="font-medium text-zinc-900">Credit summary (optional)</div>
                <p className="mt-1">Soft-inquiry credit score + high-level tradeline summary where allowed by law.</p>
              </div>
              <div>
                <div className="font-medium text-zinc-900">Result delivery</div>
                <p className="mt-1">Expiring, signed links via email. CSV/PDF available for audit.</p>
              </div>
              <div>
                <div className="font-medium text-zinc-900">Permissions &amp; audit</div>
                <p className="mt-1">Per-report access, reviewer accounts, and activity logs.</p>
              </div>
              <div>
                <div className="font-medium text-zinc-900">Support</div>
                <p className="mt-1">Email support for reviewers and consumers during disputes/corrections.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECURITY SUMMARY */}
      <section>
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-2xl border border-zinc-200/70 bg-white/80 p-6 shadow-sm backdrop-blur">
            <h2 className="text-xl font-semibold">Security &amp; data handling</h2>
            <div className="mt-3 grid gap-4 md:grid-cols-3 text-sm text-zinc-700">
              <div>
                <div className="font-medium text-zinc-900">Minimum retention</div>
                <p className="mt-1">We keep only what’s required for reporting and legal recordkeeping; then securely delete.</p>
              </div>
              <div>
                <div className="font-medium text-zinc-900">Encrypted transport &amp; storage</div>
                <p className="mt-1">TLS in transit; encrypted at rest for stored records and audit artifacts.</p>
              </div>
              <div>
                <div className="font-medium text-zinc-900">Access controls</div>
                <p className="mt-1">Role-based access, per-report permissions, and monitoring to prevent unauthorized use.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <section>
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-2xl bg-white/70 ring-1 ring-zinc-200/70 backdrop-blur p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-lg font-semibold">Ready to run a report?</div>
              <p className="text-sm text-zinc-700">Pick a plan and invite the applicant in minutes.</p>
            </div>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center rounded-lg bg-brand-300 text-zinc-900 px-4 py-2.5 text-sm font-medium shadow-sm transition-colors hover:bg-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-300 focus:ring-offset-2"
            >
              Get started
            </Link>
          </div>
        </div>
      </section>

      {/* COMPLIANCE & DISCLOSURES (bottom of page) */}
      <section className="pb-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-2xl border border-zinc-200/70 bg-white/80 p-6 shadow-sm backdrop-blur">
            <h2 className="text-xl font-semibold">Compliance &amp; required disclosures</h2>
            <p className="mt-2 text-sm text-zinc-700">
              The following is provided for general information only and does not constitute legal advice. Requirements vary by
              jurisdiction and use case. You are responsible for your compliance obligations.
            </p>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {/* FCRA */}
              <div className="rounded-xl border border-zinc-200/70 bg-white p-5">
                <div className="font-semibold text-zinc-900">FCRA notices (tenant/employment use)</div>
                <ul className="mt-3 list-disc pl-5 text-sm text-zinc-700 space-y-2">
                  <li>
                    You must have a permissible purpose and a certification of compliance on file before requesting a report.
                  </li>
                  <li>
                    Provide a clear, standalone disclosure and obtain <span className="font-medium">written authorization</span> from the
                    consumer prior to the request.
                  </li>
                  <li>
                    If you may take adverse action (e.g., deny tenancy/employment) based on a report, you must follow{" "}
                    <span className="font-medium">pre-adverse</span> and <span className="font-medium">adverse action</span> procedures
                    (notices, copy of report, rights summary, time to respond).
                  </li>
                  <li>
                    Use reports only for the certified purpose; do not reuse or share for other reasons. Retain and dispose records
                    securely per your policy and applicable law.
                  </li>
                </ul>
              </div>

              {/* GLBA */}
              <div className="rounded-xl border border-zinc-200/70 bg-white p-5">
                <div className="font-semibold text-zinc-900">GLBA &amp; privacy</div>
                <ul className="mt-3 list-disc pl-5 text-sm text-zinc-700 space-y-2">
                  <li>
                    Where non-public personal information (NPI) is processed, ensure a <span className="font-medium">legitimate business
                    need</span> and safeguard it under GLBA-aligned practices.
                  </li>
                  <li>
                    Do not sell, share, or reuse report data for marketing or any purpose other than the certified screening decision.
                  </li>
                  <li>
                    Retain reports only as long as necessary for your records and applicable regulations; then securely delete.
                  </li>
                  <li>
                    Provide a contact method for consumer questions and disputes; respond and correct as required by law.
                  </li>
                </ul>
              </div>
            </div>

            <p className="mt-6 text-xs text-zinc-600">
              By using Clear Ground Verify, you agree to follow all applicable laws and your organization’s policies. Additional notices
              will be presented to the consumer during the invitation/authorization step before any background check is initiated.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
