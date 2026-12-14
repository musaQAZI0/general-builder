import { COMPANY } from "@/lib/company";
export default function DashboardAccountsPage() {

return (<>
<h1 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">Accounts</h1>
          <section aria-label="Accounts">
            <div className="grid gap-5 lg:grid-cols-[.9fr_1.1fr]">
              <div className="border border-[#082638]/10 bg-white p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[.18em] text-[#007f78]">Company details</p>
                <h2 className="mt-3 text-2xl font-bold">{COMPANY.name}</h2>
                <div className="mt-5 text-sm leading-6 text-slate-600">
                  {COMPANY.address.map((line) => <p key={line}>{line}</p>)}
                  <p className="mt-4">Co. Reg. No.: <span className="font-bold text-[#007f78]">{COMPANY.registrationNumber}</span></p>
                </div>
              </div>
              <div className="border border-[#082638]/10 bg-white p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[.18em] text-[#007f78]">Documents</p>
                <h2 className="mt-3 text-2xl font-bold">Invoices and estimates</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">Documents sent by the accounts team should be checked against the company details shown here.</p>
                <div className="mt-6 border border-dashed border-[#082638]/20 bg-[#f5f7f8] p-5">
                  <p className="font-bold">No documents uploaded yet.</p>
                  <p className="mt-1 text-sm text-slate-600">Invoices and estimates can be added here in a future portal update.</p>
                </div>
              </div>
            </div>
          </section>


</>);
}
