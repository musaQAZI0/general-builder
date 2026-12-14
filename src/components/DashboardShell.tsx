"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useState } from "react";
import { COMPANY } from "@/lib/company";
import DashboardIcon from "./DashboardIcon";
const navItems = [
  ["Overview", "/dashboard"],
  ["Requests", "/dashboard/requests"],
  ["Services", "/dashboard/services"],
  ["Accounts", "/dashboard/accounts"],
  ["Support", "/dashboard/support"],
] as const;

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: session } = useSession();
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || (href === "/dashboard/requests" && pathname === "/dashboard/request");
  const pageTitle = pathname === "/dashboard/request" ? "New request" : navItems.find(([, href]) => isActive(href))?.[0] || "Client workspace";
  return (
    <div onKeyDown={event => { if (event.key === "Escape") setMenuOpen(false); }} className="dashboard-shell min-h-screen bg-[#f5f7f8] text-[#082638] lg:grid lg:grid-cols-[260px_1fr]">
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[292px] flex-col bg-[#082638] text-white transition-transform lg:sticky lg:top-0 lg:h-screen lg:w-auto lg:translate-x-0 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-[86px] shrink-0 items-center justify-between border-b border-white/10 px-6">
          <Link href="/" className="flex items-center gap-3">
            <span className="relative h-11 w-11 overflow-hidden bg-white">
              <Image src="/flint-mark.svg" alt="" fill sizes="44px" className="object-contain p-1" priority />
            </span>
            <span>
              <span className="block text-sm font-extrabold uppercase tracking-[.14em]">Flint LTD</span>
              <span className="text-[11px] font-semibold uppercase tracking-[.16em] text-white/70">Client portal</span>
            </span>
          </Link>
          <button onClick={() => setMenuOpen(false)} aria-label="Close dashboard menu" className="grid h-11 w-11 place-items-center text-xl lg:hidden">×</button>
        </div>

        <nav aria-label="Dashboard navigation" className="flex-1 overflow-y-auto px-4 py-6">
          {navItems.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
              className={`mb-2 flex min-h-12 items-center gap-3 border-l-2 px-4 text-sm font-bold transition ${isActive(href) ? "border-[#62ccc3] bg-white/10 text-white" : "border-transparent text-white/75 hover:bg-white/5 hover:text-white"}`}
            >
              <DashboardIcon name={label} />{label}
            </Link>
          ))}
        </nav>

        <div className="border-t border-white/10 p-5">
          <div className="mb-5 border border-white/10 bg-white/[.04] p-4">
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[#62ccc3]">Signed in as</p>
            <p className="mt-2 truncate text-sm font-bold">{session?.user?.email}</p>
          </div>
          <button onClick={() => signOut({ callbackUrl: "/" })} className="w-full border border-white/15 px-4 py-3 text-left text-xs font-bold text-white/65 hover:bg-white/10 hover:text-white">
            Log out
          </button>
          {session?.user?.isAdmin && (
            <Link href="/admin" className="mt-3 block w-full border border-[#62ccc3]/60 px-4 py-3 text-xs font-bold text-[#62ccc3] hover:bg-white/10">
              Admin requests
            </Link>
          )}
        </div>
      </aside>

      {menuOpen && <button aria-label="Close dashboard overlay" onClick={() => setMenuOpen(false)} className="fixed inset-0 z-40 bg-black/40 lg:hidden" />}

      <main className="min-w-0 pb-[calc(6rem+env(safe-area-inset-bottom))] lg:pb-10">
        <header className="sticky top-0 z-30 flex h-[74px] items-center justify-between gap-3 border-b border-[#082638]/10 bg-white px-4 sm:px-8 lg:px-10">
          <div className="flex min-w-0 items-center gap-3">
            <button onClick={() => setMenuOpen(true)} aria-label="Open dashboard menu" aria-expanded={menuOpen} className="grid h-11 w-11 shrink-0 place-items-center border border-[#082638]/15 text-xl lg:hidden"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5"><path d="M4 6h16M4 12h16M4 18h16" /></svg></button>
            <div className="min-w-0"><p className="hidden text-[10px] font-bold uppercase tracking-[.16em] text-slate-600 sm:block">Client workspace</p><p className="truncate text-sm font-bold">{pageTitle}</p></div>
          </div>
          <div className="flex items-center gap-3">
            <a href={COMPANY.accounts.phoneHref} className="hidden text-sm font-bold text-[#007f78] sm:block">{COMPANY.accounts.phone}</a>
            <Link href="/dashboard/request" className="inline-flex min-h-11 items-center bg-[#082638] px-4 text-sm font-bold text-white hover:bg-[#007f78] sm:px-5">
              New request
            </Link>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-8 sm:py-9 lg:px-10">{children}</div>
      </main>
      <nav aria-label="Mobile dashboard navigation" className="fixed inset-x-0 bottom-0 z-30 grid min-h-16 grid-cols-5 border-t border-[#082638]/10 bg-white px-2 pb-[env(safe-area-inset-bottom)] lg:hidden">
        {navItems.map(([label, href]) => (
          <Link key={href} href={href} onClick={() => setMenuOpen(false)} aria-current={isActive(href) ? "page" : undefined} className={`flex min-h-16 flex-col items-center justify-center gap-1 border-t-2 text-[10px] font-bold ${isActive(href) ? "border-[#007f78] bg-[#edf4f5] text-[#007f78]" : "border-transparent text-slate-600"}`}><DashboardIcon name={label} />{label}</Link>
        ))}
      </nav>
    </div>
  );
}
