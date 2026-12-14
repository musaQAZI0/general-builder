import Link from "next/link";
import { SERVICES } from "@/lib/services";
export default function DashboardServicesPage() {

return (<>
          <section aria-label="Services">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.18em] text-[#007f78]">Start a project</p>
                <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Choose a service</h1>
              </div>
              <p className="max-w-md text-sm leading-6 text-slate-600">Pick the closest service. You can add specific details in the request form.</p>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  data-testid="service-card"
                  href={`/dashboard/request?service=${encodeURIComponent(service.title)}`}
                  className="group flex min-h-[176px] flex-col border border-[#082638]/10 bg-white p-5 text-left transition hover:border-[#007f78] hover:bg-[#007f78] hover:text-white"
                >
                  <span className="text-xs font-bold text-[#007f78] group-hover:text-[#62ccc3]">{service.icon}</span>
                  <h3 className="mt-auto font-bold">{service.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 group-hover:text-white/85">{service.description}</p>
                </Link>
              ))}
            </div>
          </section>


</>);
}
