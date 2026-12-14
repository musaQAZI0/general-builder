import Link from "next/link";
import DashboardIcon from "./DashboardIcon";
import type { QuoteSummary } from "./useDashboardQuotes";

const statusStyles: Record<string, string> = {
  Received: "border-slate-200 bg-slate-100 text-slate-700",
  Reviewing: "border-blue-200 bg-blue-50 text-blue-800",
  "Estimate Sent": "border-amber-200 bg-amber-50 text-amber-900",
  Approved: "border-teal-200 bg-teal-50 text-teal-800",
  "In Progress": "border-cyan-200 bg-cyan-50 text-cyan-900",
  Completed: "border-emerald-200 bg-emerald-50 text-emerald-800",
};

export function RequestBadge({ status }: { status: string }) {
  return <span className={`inline-flex items-center gap-2 self-start border px-3 py-1 text-xs font-bold ${statusStyles[status] || statusStyles.Received}`}><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />{status}</span>;
}

export function RequestDate({ value }: { value: string }) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return <span>Date unavailable</span>;
  return <time dateTime={date.toISOString()}>{date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/London" })}</time>;
}

export function EmptyRequests() {
  return <div className="border border-dashed border-[#082638]/20 bg-white px-6 py-12 text-center sm:py-16">
    <span className="mx-auto flex h-14 w-14 items-center justify-center bg-[#edf4f5] text-[#007f78]"><DashboardIcon name="Requests" className="h-7 w-7" /></span>
    <h2 className="mt-5 text-xl font-bold">No project requests yet</h2>
    <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-600">Tell us what you have in mind. Your request and progress updates will stay together here.</p>
    <Link href="/dashboard/request" className="mt-6 inline-flex min-h-12 items-center justify-center gap-3 bg-[#082638] px-6 text-sm font-bold text-white transition hover:bg-[#007f78]"><DashboardIcon name="Plus" />Create your first request</Link>
  </div>;
}

export function RequestLoadState({ loading, reload }: { loading: boolean; reload: () => void }) {
  if (loading) return <div role="status" className="border border-[#082638]/10 bg-white p-6"><p className="text-sm text-slate-600">Loading project requests…</p><div aria-hidden="true" className="mt-5 space-y-3 motion-safe:animate-pulse"><div className="h-4 w-1/3 bg-slate-100" /><div className="h-4 w-2/3 bg-slate-100" /></div></div>;
  return <div role="alert" className="border border-red-200 bg-white p-6"><h2 className="font-bold">Unable to load your requests.</h2><p className="mt-2 text-sm text-slate-600">Please try again to see the latest information.</p><button onClick={reload} className="mt-4 min-h-11 border border-[#082638]/20 px-5 text-sm font-bold text-[#007f78] hover:bg-[#edf4f5]">Try again</button></div>;
}

export function RequestCard({ quote }: { quote: QuoteSummary }) {
  return <article className="min-w-0 border border-[#082638]/10 bg-white p-5 sm:p-6">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <RequestBadge status={quote.status} />
      <p className="text-xs text-slate-600">Submitted <RequestDate value={quote.createdAt} /></p>
    </div>
    <h2 className="mt-4 break-words text-xl font-bold tracking-tight">{quote.service || "General enquiry"}</h2>
    <p className="mt-2 whitespace-pre-line break-words text-sm leading-6 text-slate-600">{quote.message}</p>
    {quote.adminNotes && <div className="mt-5 border-l-2 border-[#007f78] bg-[#edf4f5] p-4"><p className="text-xs font-bold uppercase tracking-wider text-[#007f78]">Latest team update</p><p className="mt-2 whitespace-pre-line break-words text-sm leading-6 text-[#082638]">{quote.adminNotes}</p></div>}
    <details className="group mt-5 border-t border-[#082638]/10 pt-1">
      <summary className="min-h-12 cursor-pointer py-4 text-sm font-bold text-[#007f78] marker:text-[#007f78]">Project details</summary>
      <dl className="grid gap-4 pb-3 text-sm sm:grid-cols-3">
        {[["Postcode", quote.postcode], ["Timeline", quote.timeline], ["Budget", quote.budget]].map(([label, value]) => <div key={label}><dt className="text-xs font-semibold uppercase tracking-wider text-slate-600">{label}</dt><dd className="mt-2 break-words font-semibold">{value || "Not supplied"}</dd></div>)}
      </dl>
      <p className="pb-2 text-xs text-slate-600">Last updated <RequestDate value={quote.updatedAt || quote.createdAt} /></p>
    </details>
  </article>;
}
