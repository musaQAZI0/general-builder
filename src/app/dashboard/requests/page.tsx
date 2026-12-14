"use client";
import Link from "next/link";
import { useDashboardQuotes } from "@/components/useDashboardQuotes";
export default function DashboardRequestsPage() {
const { quotes, loading, error, reload } = useDashboardQuotes();
return (<>
          <section aria-label="Requests">
            <div className="flex flex-col justify-between gap-4 border-b border-[#082638]/10 pb-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.18em] text-[#007f78]">Requests</p>
                <h1 className="mt-2 text-3xl font-bold">Project request status</h1>
              </div>
              <Link href="/dashboard/request" className="text-sm font-bold text-[#007f78] underline underline-offset-4">Create request</Link>
            </div>
            <div className="mt-5 grid gap-4">
              {loading ? <p role="status" className="bg-white p-6 text-sm text-slate-600">Loading project requests…</p> : error ? <div role="alert" className="border border-red-200 bg-white p-6"><p>Unable to load your requests.</p><button onClick={reload} className="mt-3 font-bold text-[#007f78] underline">Try again</button></div> : quotes.length === 0 ? (
                <article className="border border-dashed border-[#082638]/20 bg-white p-6">
                  <h3 className="text-lg font-bold">No project requests yet</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">Create your first request and it will appear here with status updates.</p>
                </article>
              ) : quotes.map((quote) => (
                <article key={quote._id} className="border border-[#082638]/10 bg-white p-6">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <span className="inline-flex bg-[#edf4f5] px-3 py-1 text-[10px] font-bold uppercase tracking-[.14em] text-[#007f78]">{quote.status}</span>
                      <h3 className="mt-4 text-lg font-bold">{quote.service || "General enquiry"}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-500">{quote.message}</p>
                    </div>
                    <p className="text-xs font-bold uppercase tracking-[.14em] text-slate-400">
                      {new Date(quote.createdAt).toLocaleDateString("en-GB")}
                    </p>
                  </div>
                  <div className="mt-5 grid gap-3 border-t border-[#082638]/10 pt-4 text-sm text-slate-600 sm:grid-cols-3">
                    <p><span className="font-bold text-[#082638]">Postcode:</span> {quote.postcode || "Not supplied"}</p>
                    <p><span className="font-bold text-[#082638]">Timeline:</span> {quote.timeline || "Not supplied"}</p>
                    <p><span className="font-bold text-[#082638]">Budget:</span> {quote.budget || "Not supplied"}</p>
                  </div>
                  {quote.adminNotes && (
                    <p className="mt-4 border-l-4 border-[#62ccc3] bg-[#f5f7f8] px-4 py-3 text-sm text-slate-700">{quote.adminNotes}</p>
                  )}
                </article>
              ))}
            </div>
          </section>


</>);
}
