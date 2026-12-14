"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import QuoteForm from "@/components/QuoteForm";

function RequestFormPanel() {
  const params = useSearchParams();
  const service = params.get("service") || "General enquiry";

  return (
    <div className="text-[#082638]">
      <div className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
          <Link href="/dashboard" className="inline-flex min-h-11 items-center hover:text-[#007f78]">Overview</Link><span aria-hidden="true">/</span>
          <Link href="/dashboard/requests" className="inline-flex min-h-11 items-center hover:text-[#007f78]">Requests</Link><span aria-hidden="true">/</span>
          <span aria-current="page" className="font-semibold text-[#082638]">New request</span>
        </nav>
        <section className="mt-4 border border-[#082638]/10 bg-white p-5 text-[#082638] sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#007f78]">Project request</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Request a Quote</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">Share the key details so Flint LTD can review the scope and respond with the right next step.</p>
          <div className="mt-7">
            <QuoteForm defaultService={service} />
          </div>
        </section>
      </div>
    </div>
  );
}

export default function DashboardRequestPage() {
  return (
    <Suspense fallback={<p role="status">Loading request form...</p>}>
      <RequestFormPanel />
    </Suspense>
  );
}
