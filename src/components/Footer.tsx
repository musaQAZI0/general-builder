import Link from "next/link";
import Image from "next/image";
import { COMPANY } from "@/lib/company";

export default function Footer() {
  return (
    <footer className="bg-[#082638] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1fr_auto_auto] lg:px-10">
        <div>
          <div className="flex items-center gap-3 text-xl font-extrabold uppercase tracking-[.15em]">
            <span className="flex h-14 w-14 items-center justify-center bg-white p-1.5"><Image src="/flint-mark.svg" alt="" width={44} height={48} /></span>
            <span>Flint <span className="font-medium text-[#62ccc3]">LTD</span></span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/75">
            Extensions, refurbishments and specialist trades delivered by one dependable team.
          </p>
          <p className="mt-4 max-w-sm text-xs leading-5 text-white/70">
            {COMPANY.address.join(", ")}
            <br />
            Co. Reg. No.: {COMPANY.registrationNumber}
          </p>
        </div>

        <div className="text-sm">
          <p className="font-bold text-white">Accounts</p>
          <a href={COMPANY.accounts.phoneHref} className="mt-3 block text-[#62ccc3] hover:text-white">
            {COMPANY.accounts.phone}
          </a>
          <a href={COMPANY.accounts.emailHref} className="mt-2 block break-all text-white/75 hover:text-[#62ccc3]">
            {COMPANY.accounts.email}
          </a>
        </div>

        <div className="flex flex-col gap-3 text-sm text-white/75">
          <Link href="/contact" className="hover:text-[#62ccc3]">Get a quote</Link>
          <a href={COMPANY.whatsapp.href} target="_blank" rel="noopener noreferrer" className="hover:text-[#62ccc3]">WhatsApp {COMPANY.whatsapp.label}</a>
          <Link href="/login" className="hover:text-[#62ccc3]">Client login</Link>
          <p className="pt-2 font-bold text-white">Areas served</p>
          <Link href="/areas/richmond" className="hover:text-[#62ccc3]">Richmond</Link>
          <Link href="/areas/clapham" className="hover:text-[#62ccc3]">Clapham</Link>
          <Link href="/areas/hampstead" className="hover:text-[#62ccc3]">Hampstead</Link>
          <Link href="/areas/ealing" className="hover:text-[#62ccc3]">Ealing</Link>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-2 border-t border-white/10 px-5 py-5 text-xs text-white/70 sm:flex-row sm:justify-between sm:px-8 lg:px-10">
        <span>Copyright {new Date().getFullYear()} Flint LTD</span>
        <span>Professional building services across London.</span>
      </div>
    </footer>
  );
}
