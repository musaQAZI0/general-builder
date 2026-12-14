import { COMPANY } from "@/lib/company";
export default function DashboardSupportPage() {

return (<>
          <section aria-label="Support">
            <div className="flex flex-col justify-between gap-6 border-t border-[#082638]/10 py-8 sm:flex-row sm:items-center">
              <div>
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Need help?</h1>
                <p className="mt-3 text-sm leading-6 text-slate-600">Contact accounts for invoices, or start a request for project work.</p>
              </div>
              <div className="flex flex-col gap-2 text-sm font-bold sm:items-end">
                <a href={COMPANY.whatsapp.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-[#007f78]">WhatsApp {COMPANY.whatsapp.label}</a>
                <a href={COMPANY.accounts.phoneHref} className="text-[#007f78]">{COMPANY.accounts.phone}</a>
                <a href={COMPANY.accounts.emailHref} className="break-all text-[#007f78]">{COMPANY.accounts.email}</a>
              </div>
            </div>
          </section>

</>);
}
