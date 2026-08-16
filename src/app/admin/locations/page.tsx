import { AdminShell } from "@/components/admin/admin-shell";

export default function AdminLocationsPage() {
  return <AdminShell title="Locations" description="Manage cities, service areas and active pincodes."><div className="rounded-2xl border border-neutral-200 bg-white p-5">Chennai • Tirupattur • Vellore</div></AdminShell>;
}
