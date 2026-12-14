"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { COMPANY } from "@/lib/company";
import DashboardIcon from "@/components/DashboardIcon";
import { EmptyRequests, RequestBadge, RequestDate, RequestLoadState } from "@/components/DashboardRequestsUI";
import { useDashboardQuotes } from "@/components/useDashboardQuotes";

export default function DashboardPage() {
  const { data: session } = useSession();
  const firstName = session?.user?.email?.split("@")[0]?.split(/[._-]/)[0] || "there";
  const { quotes, loading, error, reload } = useDashboardQuotes();
  const completed = quotes.filter(quote => quote.status === "Completed").length;
  const recent = [...quotes].sort((a, b) => new Date(b.updatedAt || b.createdAt).getTime() - new Date(a.updatedAt || a.createdAt).getTime()).slice(0, 3);
  return <>
    <section className="grid gap-5 xl:grid-cols-[1.6fr_1fr]">
      <div className="border border-[#082638]/10 bg-white p-6 sm:p-8">
        <p className="eyebrow text-[#007f78]">Your project hub</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Good to see you, <span className="capitalize">{firstName}</span>.</h1>
        <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">A clear view of your projects, from your first enquiry to the finishing touches. Start a request or catch up on the latest progress below.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href="/dashboard/request" className="inline-flex min-h-12 items-center justify-center gap-3 bg-[#082638] px-5 text-sm font-bold text-white hover:bg-[#007f78]"><DashboardIcon name="Plus" />Start project request</Link>
          <Link href="/dashboard/services" className="inline-flex min-h-12 items-center justify-center gap-3 border border-[#082638]/15 px-5 text-sm font-bold hover:bg-[#edf4f5]">Explore services<DashboardIcon name="Arrow" /></Link>
        </div>
      </div>
      <aside className="bg-[#082638] p-6 text-white sm:p-8">
        <p className="eyebrow text-[#62ccc3]">Here to help</p><h2 className="mt-3 text-xl font-bold">Accounts Department</h2>
        <p className="mt-3 text-sm leading-6 text-white/75">Questions about invoices or payments? Speak directly with our accounts team.</p>
        <div className="mt-5 space-y-3 border-t border-white/15 pt-5"><a href={COMPANY.accounts.phoneHref} className="block text-lg font-bold text-[#62ccc3]">{COMPANY.accounts.phone}</a><a href={COMPANY.accounts.emailHref} className="block break-all text-sm text-white">{COMPANY.accounts.email}</a></div>
      </aside>
    </section>
    <section aria-label="Request summary" className="mt-5 grid gap-3 sm:grid-cols-3 sm:gap-5">
      {[["Total requests", quotes.length, "Every enquiry in one place"], ["Active requests", quotes.length - completed, "Received through to in progress"], ["Completed", completed, "Projects marked complete"]].map(([label, count, description]) => <article key={label} className="flex items-center gap-5 border border-[#082638]/10 bg-white p-5 sm:block sm:p-6"><p className="min-w-12 text-3xl font-bold tabular-nums text-[#007f78]">{loading ? "…" : error ? "—" : count}</p><div><h2 className="font-bold sm:mt-3">{label}</h2><p className="mt-1 text-xs leading-5 text-slate-600">{description}</p></div></article>)}
    </section>
    <section aria-label="Recent activity" className="mt-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-xl font-bold tracking-tight sm:text-2xl">Recent activity</h2><p className="mt-2 text-sm text-slate-600">Your most recently updated requests.</p></div><Link href="/dashboard/requests" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#007f78]">View all requests<DashboardIcon name="Arrow" /></Link></div>
      {loading || error ? <RequestLoadState loading={loading} reload={reload} /> : !quotes.length ? <EmptyRequests /> : <div className="divide-y divide-[#082638]/10 border border-[#082638]/10 bg-white">{recent.map(quote => <article key={quote._id} className="p-5 sm:p-6"><div className="flex flex-wrap items-center justify-between gap-3"><h3 className="min-w-0 break-words font-bold">{quote.service || "General enquiry"}</h3><RequestBadge status={quote.status} /></div><p className="mt-3 line-clamp-2 break-words text-sm leading-6 text-slate-600">{quote.adminNotes || quote.message}</p><p className="mt-3 text-xs text-slate-600">Updated <RequestDate value={quote.updatedAt || quote.createdAt} /></p></article>)}</div>}
    </section>
  </>;
}
