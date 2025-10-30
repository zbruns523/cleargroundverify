// src/app/account/page.tsx
"use client";

import { useEffect, useState } from "react";


type OrderRow = {
  id: string;
  plan: string;
  status: string;
  createdAt: string;
  applicantName: string | null;
  applicantEmail: string | null;
  reviewerEmail: string | null;
  vendorStatus: string | null;
  vendorSummary: string | null;
  vendorReportUrl: string | null;
};
function fmt(dt: string) {
  try {
    return new Date(dt).toLocaleString([], {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return dt;
  }
}
export default function AccountPage() {
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/my/orders", { cache: "no-store" });
        if (!res.ok) {
          const d = await res.json().catch(() => ({}));
          throw new Error(d?.error || `Failed (${res.status})`);
        }
        const d = await res.json();
        setOrders(d.orders || []);
      } catch (e: any) {
        setErr(e?.message || "Failed to load");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="container py-10">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Your orders</h1>
          <p className="text-sm text-zinc-600">
            Safe summary only (no SSN/DOB stored). Reports open at the vendor.
          </p>
        </div>
      </div>

      {err && (
        <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 mb-4">
          {err}
        </div>
      )}

      {loading ? (
        <div className="text-sm text-zinc-600">Loading…</div>
      ) : orders.length === 0 ? (
        <div className="rounded-2xl border bg-white p-8 text-center text-zinc-600">
          No orders yet.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border bg-white">
          <table className="w-full text-sm">
            <thead className="bg-zinc-50">
              <tr className="text-left">
                <th className="py-3 px-4">Created</th>
                <th className="py-3 px-4">Plan</th>
                <th className="py-3 px-4">Applicant</th>
                <th className="py-3 px-4">Vendor status</th>
                <th className="py-3 px-4">Summary</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-t">
<td className="py-3 px-4 whitespace-nowrap">
  {fmt(o.createdAt)}
</td>
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center rounded-lg border px-2 py-1">
                      {o.plan}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-medium">
                      {o.applicantName || "—"}
                    </div>
                    <div className="text-xs text-zinc-600">
                      {o.applicantEmail || "—"}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <StatusPill text={o.vendorStatus || o.status} />
                  </td>
                  <td className="py-3 px-4 max-w-[360px]">
                    <div className="truncate text-zinc-700">
                      {o.vendorSummary || "—"}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      {o.vendorReportUrl ? (
                        <a
                          href={o.vendorReportUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-ghost"
                        >
                          View report
                        </a>
                      ) : (
                        <span className="text-xs text-zinc-500">No report yet</span>
                      )}
                      {/* Example: Resend invite if you’ve built /api/orders/[id]/resend */}
                      {/* <ResendButton id={o.id} /> */}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function StatusPill({ text }: { text?: string | null }) {
  const t = (text || "UNKNOWN").toUpperCase();
  const styles =
    t === "REPORT_READY" || t === "COMPLETE"
      ? "bg-emerald-100 text-emerald-700 border-emerald-200"
      : t.includes("PROGRESS") || t === "SUBMITTED_TO_VENDOR"
      ? "bg-blue-100 text-blue-700 border-blue-200"
      : t === "ERROR" || t === "REJECTED"
      ? "bg-red-100 text-red-700 border-red-200"
      : "bg-zinc-100 text-zinc-700 border-zinc-200";
  return (
    <span className={`inline-flex items-center rounded-lg border px-2 py-1 ${styles}`}>
      {t}
    </span>
  );
}