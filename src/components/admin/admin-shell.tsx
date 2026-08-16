import Link from "next/link";
import { Activity, CalendarDays, CreditCard, LayoutDashboard, MapPinned, PackageSearch, Tags, UsersRound, Wrench } from "lucide-react";

const nav = [
  ["Dashboard", "/admin", LayoutDashboard],
  ["Bookings", "/admin/bookings", CalendarDays],
  ["Technicians", "/admin/technicians", Wrench],
  ["Services", "/admin/services", PackageSearch],
  ["Categories", "/admin/categories", Activity],
  ["Locations", "/admin/locations", MapPinned],
  ["Coupons", "/admin/coupons", Tags],
  ["Payments", "/admin/payments", CreditCard],
  ["Customers", "/admin/customers", UsersRound],
] as const;

export function AdminShell({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto grid w-full max-w-7xl flex-1 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[280px_1fr] lg:px-8">
      <aside className="enterprise-panel overflow-hidden p-0 lg:sticky lg:top-24 lg:self-start">
        <div className="border-b border-neutral-200 bg-neutral-950 p-4 text-white">
          <p className="text-sm font-bold">Operations console</p>
          <p className="mt-1 text-xs text-neutral-300">Bookings, technicians, payments and catalogue controls</p>
        </div>
        <div className="p-3">
          <nav className="grid gap-1">
            {nav.map(([label, href, Icon]) => (
              <Link key={href} href={href} className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-neutral-600 hover:bg-neutral-50">
                <Icon className="h-4 w-4" /> {label}
              </Link>
            ))}
          </nav>
        </div>
      </aside>
      <section className="min-w-0">
        <div className="enterprise-panel p-5">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-violet-700">Admin</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-950">{title}</h1>
          <p className="mt-2 text-neutral-500">{description}</p>
        </div>
        <div className="mt-6">{children}</div>
      </section>
    </main>
  );
}

export function AdminMetric({ label, value }: { label: string; value: string }) {
  return <div className="enterprise-card p-5"><p className="text-sm text-neutral-500">{label}</p><p className="mt-2 text-2xl font-bold text-neutral-950">{value}</p></div>;
}
