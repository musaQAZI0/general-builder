"use client";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { COMPANY } from "@/lib/company";
import { useDashboardQuotes } from "@/components/useDashboardQuotes";
export default function DashboardPage() {
  const { data: session } = useSession();
  const firstName = session?.user?.email?.split("@")[0]?.split(/[._-]/)[0] || "there";
  const { quotes, loading, error } = useDashboardQuotes();
  return (<>
          <section className="grid gap-6 lg:grid-cols-[1.35fr_.65fr]">
            <div className="border border-[#082638]/10 bg-white p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#007f78]">Welcome back</p>
              <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
                Good to see you, <span className="capitalize">{firstName}</span>.
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
                Use this portal to start building requests, check what happens next, and find the correct account team contact details.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href="/dashboard/request" className="inline-flex min-h-12 items-center justify-center bg-[#082638] px-6 text-sm font-bold text-white hover:bg-[#007f78]">Start project request</Link>
                <Link href="/dashboard/accounts" className="inline-flex min-h-12 items-center justify-center border border-[#082638]/15 px-6 text-sm font-bold hover:bg-[#f5f7f8]">View accounts</Link>
              </div>
            </div>

            <aside className="border border-[#082638]/10 bg-[#082638] p-6 text-white sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#62ccc3]">Priority contact</p>
              <h2 className="mt-4 text-2xl font-bold">Accounts Department</h2>
              <p className="mt-3 text-sm leading-6 text-white/55">For invoice, payment or company account queries.</p>
              <div className="mt-7 space-y-3 border-t border-white/10 pt-6">
                <a href={COMPANY.accounts.phoneHref} className="block text-xl font-bold text-[#62ccc3]">{COMPANY.accounts.phone}</a>
                <a href={COMPANY.accounts.emailHref} className="block break-all text-sm font-bold text-white">{COMPANY.accounts.email}</a>
              </div>
            </aside>
          </section>

          <section className="mt-6 grid gap-4 md:grid-cols-3">
            <article className="border border-[#082638]/10 bg-white p-5">
              <p className="text-3xl font-bold">{loading ? "…" : error ? "—" : quotes.length}</p>
              <h2 className="mt-3 font-bold">Saved requests</h2>
              <p className="mt-1 text-sm text-slate-500">Project enquiries in your account</p>
            </article>
            <article className="border border-[#082638]/10 bg-white p-5">
              <p className="text-3xl font-bold">24h</p>
              <h2 className="mt-3 font-bold">Typical reply</h2>
              <p className="mt-1 text-sm text-slate-500">Initial response window</p>
            </article>
            <article className="border border-[#082638]/10 bg-white p-5">
              <p className="text-3xl font-bold">1</p>
              <h2 className="mt-3 font-bold">Project lead</h2>
              <p className="mt-1 text-sm text-slate-500">Single point of contact</p>
            </article>
          </section>

<div className="mt-8 grid gap-4 sm:grid-cols-2">
  <Link href="/dashboard/requests" className="border border-[#082638]/10 bg-white p-6 font-bold hover:border-[#007f78]">View project requests →</Link>
  <Link href="/dashboard/services" className="border border-[#082638]/10 bg-white p-6 font-bold hover:border-[#007f78]">Browse building services →</Link>
</div>
</>);
}
