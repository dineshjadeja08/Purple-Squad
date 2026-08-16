import { AdminMetric, AdminShell } from "@/components/admin/admin-shell";

export const metadata = { title: "Admin" };

export default function AdminPage() {
  return (
    <AdminShell title="Operations Dashboard" description="Monitor bookings, assignments, jobs, revenue and payment exceptions.">
      <div className="grid gap-4 md:grid-cols-3">
        <AdminMetric label="Bookings Today" value="12" />
        <AdminMetric label="Pending Assignments" value="4" />
        <AdminMetric label="Payment Failures" value="1" />
      </div>
      <section className="mt-6 enterprise-card p-5">
        <h2 className="font-semibold text-neutral-950">Bookings requiring attention</h2>
        <p className="mt-2 text-sm text-neutral-500">Payment failures, unassigned jobs and cancellation review queues are grouped for fast daily triage.</p>
      </section>
    </AdminShell>
  );
}
