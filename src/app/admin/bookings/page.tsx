import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";

export const metadata = { title: "Admin Bookings" };

export default function AdminBookingsPage() {
  return (
    <AdminShell title="Bookings" description="Search and filter operational bookings.">
      <div className="overflow-hidden enterprise-card">
        <div className="grid grid-cols-6 gap-3 border-b border-neutral-100 bg-neutral-50 p-4 text-xs font-semibold uppercase tracking-wide text-neutral-500">
          <span>Booking ID</span><span>Customer</span><span>Service</span><span>Status</span><span>Payment</span><span>Action</span>
        </div>
        <div className="grid grid-cols-6 gap-3 p-4 text-sm text-neutral-700">
          <span className="font-semibold text-neutral-950">PS-260816-1048</span><span>Dinesh</span><span>AC Foam Jet</span><span><span className="rounded-md bg-violet-50 px-2 py-1 font-semibold text-violet-800">Assigned</span></span><span><span className="rounded-md bg-amber-50 px-2 py-1 font-semibold text-amber-800">Pending</span></span><Link href="/admin/bookings/demo" className="font-semibold text-violet-700">Open</Link>
        </div>
      </div>
    </AdminShell>
  );
}
