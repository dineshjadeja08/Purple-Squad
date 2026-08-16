import { AdminShell } from "@/components/admin/admin-shell";

export default function AdminPaymentsPage() {
  return <AdminShell title="Payments" description="Review Razorpay attempts, paid states, failures and refund requirements."><div className="rounded-2xl border border-neutral-200 bg-white p-5">Payment attempts table foundation</div></AdminShell>;
}
