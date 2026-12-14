"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { COMPANY } from "@/lib/company";

const publicLinks = [
  ["Services", "/#services"],
  ["Process", "/#process"],
  ["Projects", "/#projects"],
  ["Contact", "/contact"],
];

function Logo() {
  return (
    <span className="flex items-center gap-3">
      <span className="relative h-14 w-12">
        <Image
          src="/flint-mark.svg"
          alt=""
          fill
          sizes="48px"
          className="object-contain"
          priority
        />
      </span>
      <span>
        <span className="block text-[20px] font-extrabold uppercase tracking-[.12em] text-[#082638]">Flint <span className="font-medium text-[#007f78]">LTD</span></span>
        <span className="hidden text-[11px] font-semibold uppercase tracking-[.16em] text-slate-400 sm:block">
          London construction
        </span>
      </span>
    </span>
  );
}

export default function Navbar() {
  const { data: session, status } = useSession();
  const [open, setOpen] = useState(false);
  const authed = status === "authenticated";

  return (
    <header className="sticky top-0 z-40 border-b border-[#082638]/10 bg-white/95 backdrop-blur">
      <div className="hidden border-b border-[#082638]/10 bg-[#082638] text-white lg:block">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-10 text-xs">
          <span className="font-semibold text-white/70">Company Reg. No. {COMPANY.registrationNumber}</span>
          <div className="flex items-center gap-6">
            <a href={COMPANY.accounts.phoneHref} className="font-bold text-[#62ccc3]">{COMPANY.accounts.phone}</a>
            <a href={COMPANY.accounts.emailHref} className="text-white/70 hover:text-white">{COMPANY.accounts.email}</a>
          </div>
        </div>
      </div>

      <nav className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link href="/" onClick={() => setOpen(false)} aria-label="Flint LTD home">
          <Logo />
        </Link>

        <div className="hidden items-center gap-7 text-sm lg:flex">
          {authed ? (
            <>
              <Link href="/dashboard" className="font-semibold text-[#082638]/70 hover:text-[#007f78]">Client portal</Link>
              <span className="max-w-[190px] truncate text-xs text-slate-500">{session.user?.email}</span>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="border border-[#082638]/15 px-5 py-2.5 text-sm font-bold text-[#082638] hover:bg-[#082638] hover:text-white"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              {publicLinks.map(([label, href]) => (
                <Link key={label} href={href} className="font-semibold text-[#082638]/70 hover:text-[#007f78]">
                  {label}
                </Link>
              ))}
              <Link href="/login" className="font-semibold text-[#082638]">Client login</Link>
              <Link href="/contact" className="bg-[#082638] px-5 py-3 font-bold text-white transition hover:bg-[#007f78]">
                Get a quote
              </Link>
            </>
          )}
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center border border-[#082638]/15 text-[#082638] lg:hidden"
        >
          <span className="text-xl">{open ? "x" : "="}</span>
        </button>
      </nav>

      <div data-testid="mobile-menu" className={`overflow-hidden border-[#082638]/10 bg-white transition-all lg:hidden ${open ? "max-h-[430px] border-t" : "max-h-0"}`}>
        <div className="flex flex-col gap-1 px-5 py-5 text-sm">
          {authed ? (
            <>
              <Link onClick={() => setOpen(false)} href="/dashboard" className="py-3 font-bold">Client portal</Link>
              <button onClick={() => signOut({ callbackUrl: "/" })} className="mt-2 bg-[#082638] px-5 py-3 text-left font-bold text-white">Log out</button>
            </>
          ) : (
            <>
              {publicLinks.map(([label, href]) => (
                <Link key={label} onClick={() => setOpen(false)} href={href} className="py-3 font-semibold">
                  {label}
                </Link>
              ))}
              <a href={COMPANY.accounts.phoneHref} className="py-3 font-semibold text-[#007f78]">{COMPANY.accounts.phone}</a>
              <Link onClick={() => setOpen(false)} href="/login" className="py-3 font-semibold">Client login</Link>
              <Link onClick={() => setOpen(false)} href="/contact" className="mt-2 bg-[#082638] px-5 py-3 text-center font-bold text-white">
                Get a quote
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
