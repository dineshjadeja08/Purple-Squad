import Link from "next/link";
import { BadgeCheck, BriefcaseBusiness, IndianRupee, ListChecks, UserRound } from "lucide-react";

const nav = [
  ["Dashboard", "/partner/dashboard", BriefcaseBusiness],
  ["Jobs", "/partner/jobs", ListChecks],
  ["Earnings", "/partner/earnings", IndianRupee],
  ["Profile", "/partner/profile", UserRound],
] as const;

export function PartnerShell({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 pb-24 sm:px-6">
      <div className="enterprise-panel p-5">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-violet-700"><BadgeCheck className="h-4 w-4" /> Technician app</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-950">{title}</h1>
            <p className="mt-2 text-neutral-500">{description}</p>
          </div>
          <nav className="flex gap-2 overflow-x-auto">
            {nav.map(([label, href, Icon]) => (
              <Link key={href} href={href} className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-neutral-600">
                <Icon className="h-4 w-4" /> {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <div className="mt-6">{children}</div>
    </main>
  );
}

export function JobCard({ status = "Assigned" }: { status?: string }) {
  return (
    <article className="enterprise-card p-5">
      <p className="text-sm font-semibold text-violet-700">PS-260816-1048</p>
      <h2 className="mt-2 font-bold text-neutral-950">AC Foam Jet Service</h2>
      <p className="mt-2 text-sm text-neutral-500">10:30 AM • Tirupattur • Housing Board Road</p>
      <p className="mt-3 inline-flex rounded-md bg-violet-50 px-3 py-1 text-sm font-semibold text-violet-800">{status}</p>
      <Link href="/partner/jobs/demo" className="mt-4 inline-flex h-10 items-center rounded-lg bg-violet-700 px-4 text-sm font-semibold text-white">View Job</Link>
    </article>
  );
}
