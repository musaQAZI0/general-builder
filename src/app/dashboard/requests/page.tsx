"use client";

import Link from "next/link";
import { useState } from "react";
import DashboardIcon from "@/components/DashboardIcon";
import { EmptyRequests, RequestCard, RequestLoadState } from "@/components/DashboardRequestsUI";
import { useDashboardQuotes } from "@/components/useDashboardQuotes";

export default function DashboardRequestsPage() {
  const { quotes, loading, error, reload } = useDashboardQuotes();
  const [filter, setFilter] = useState("All requests");
  const visible = quotes.filter(quote => filter === "All requests" || (filter === "Active" ? quote.status !== "Completed" : quote.status === "Completed"));
  return <section aria-label="Requests">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div><p className="eyebrow text-[#007f78]">Your projects</p><h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Project request status</h1><p className="mt-3 text-sm leading-6 text-slate-600">Follow your requests from the first enquiry to the final handover.</p></div>
      <Link href="/dashboard/request" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 bg-[#082638] px-5 text-sm font-bold text-white hover:bg-[#007f78]"><DashboardIcon name="Plus" />Create request</Link>
    </div>
    <div className="mt-7">
      {loading || error ? <RequestLoadState loading={loading} reload={reload} /> : quotes.length === 0 ? <EmptyRequests /> : <>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-[#082638]/10 pb-4">
          <div role="group" aria-label="Filter requests" className="flex flex-wrap gap-1 bg-white p-1">
            {["All requests", "Active", "Completed"].map(label => <button key={label} onClick={() => setFilter(label)} aria-pressed={filter === label} className={`min-h-11 px-4 text-sm font-semibold transition ${filter === label ? "bg-[#082638] text-white" : "text-slate-600 hover:bg-[#edf4f5]"}`}>{label}</button>)}
          </div>
          <p role="status" className="text-xs font-semibold text-slate-600">{visible.length} {visible.length === 1 ? "request" : "requests"}</p>
        </div>
        <div className="grid gap-4">{visible.length ? visible.map(quote => <RequestCard key={quote._id} quote={quote} />) : <div className="border border-[#082638]/10 bg-white p-8 text-center"><h2 className="text-lg font-bold">No {filter.toLowerCase()} requests</h2><p className="mt-2 text-sm text-slate-600">Try another filter to find your projects.</p><button onClick={() => setFilter("All requests")} className="mt-4 min-h-11 px-4 text-sm font-bold text-[#007f78] underline">Show all requests</button></div>}</div>
      </>}
    </div>
  </section>;
}
