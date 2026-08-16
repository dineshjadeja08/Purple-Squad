import { AdminShell } from "@/components/admin/admin-shell";

export const metadata = { title: "Admin Booking Detail" };

export default function AdminBookingDetailPage() {
  return (
    <AdminShell title="Booking PS-260816-1048" description="Review customer context, job progress, payment state and technician assignment.">
      <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
        <section className="enterprise-card p-5"><h2 className="font-semibold">Summary</h2><p className="mt-2 text-sm text-neutral-500">Customer, service, address, issue details, attachments and timeline.</p></section>
        <section className="enterprise-card p-5"><h2 className="font-semibold">Operations</h2><button className="mt-4 h-10 w-full rounded-lg bg-violet-700 text-sm font-semibold text-white">Assign Technician</button><button className="mt-2 h-10 w-full rounded-lg border border-neutral-200 text-sm font-semibold">View Payment</button></section>
      </div>
    </AdminShell>
  );
}
