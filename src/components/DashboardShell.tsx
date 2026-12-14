"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useState } from "react";
import { COMPANY } from "@/lib/company";
const navItems = [
  ["Overview", "/dashboard"],
  ["Requests", "/dashboard/requests"],
  ["Services", "/dashboard/services"],
  ["Accounts", "/dashboard/accounts"],
  ["Support", "/dashboard/support"],
];

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: session } = useSession();
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || (href === "/dashboard/requests" && pathname === "/dashboard/request");
  return (
    <div className="min-h-screen bg-[#f5f7f8] text-[#082638] lg:grid lg:grid-cols-[280px_1fr]">
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[292px] flex-col bg-[#082638] text-white transition-transform lg:sticky lg:top-0 lg:h-screen lg:w-auto lg:translate-x-0 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-[86px] items-center justify-between border-b border-white/10 px-6">
          <Link href="/" className="flex items-center gap-3">
            <span className="relative h-11 w-11 overflow-hidden bg-white">
              <Image src="/flint-mark.svg" alt="" fill sizes="44px" className="object-contain p-1" priority />
            </span>
            <span>
              <span className="block text-sm font-extrabold uppercase tracking-[.14em]">Flint LTD</span>
              <span className="text-[11px] font-semibold uppercase tracking-[.16em] text-white/40">Client portal</span>
            </span>
          </Link>
          <button onClick={() => setMenuOpen(false)} aria-label="Close dashboard menu" className="text-xl lg:hidden">x</button>
        </div>

        <nav aria-label="Dashboard navigation" className="flex-1 overflow-y-auto px-4 py-6">
          {navItems.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
              className={`mb-1 flex min-h-12 items-center border-l-2 px-4 text-sm font-bold transition ${isActive(href) ? "border-[#62ccc3] bg-white/10 text-white" : "border-transparent text-white/55 hover:bg-white/5 hover:text-white"}`}
            >
              {label}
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

      <main className="min-w-0 pb-24">
        <header className="sticky top-0 z-30 flex h-[74px] items-center justify-between border-b border-[#082638]/10 bg-white px-5 sm:px-8 lg:px-10">
          <button onClick={() => setMenuOpen(true)} aria-label="Open dashboard menu" className="grid h-10 w-10 place-items-center border border-[#082638]/15 text-xl lg:hidden">=</button>
          <div className="hidden lg:block">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-slate-400">Client workspace</p>
            <p className="text-sm font-bold">{navItems.find(([, href]) => isActive(href))?.[0] || "Client workspace"}</p>
          </div>
          <div className="flex items-center gap-3">
            <a href={COMPANY.accounts.phoneHref} className="hidden text-sm font-bold text-[#007f78] sm:block">{COMPANY.accounts.phone}</a>
            <Link href="/dashboard/request" className="inline-flex min-h-11 items-center bg-[#082638] px-4 text-sm font-bold text-white hover:bg-[#007f78] sm:px-5">
              New request
            </Link>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10">{children}</div>
      </main>
      <nav aria-label="Mobile dashboard navigation" className="fixed inset-x-0 bottom-0 z-30 grid min-h-16 grid-cols-5 border-t border-[#082638]/10 bg-white px-2 pb-[env(safe-area-inset-bottom)] lg:hidden">
        {navItems.map(([label, href]) => (
          <Link key={href} href={href} onClick={() => setMenuOpen(false)} aria-current={isActive(href) ? "page" : undefined} className={`flex items-center justify-center border-t-2 text-[11px] font-bold ${isActive(href) ? "border-[#007f78] text-[#007f78]" : "border-transparent text-slate-500"}`}>{label}</Link>
        ))}
      </nav>
    </div>
  );
}
