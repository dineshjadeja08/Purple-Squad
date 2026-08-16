import { AdminShell } from "@/components/admin/admin-shell";

export const metadata = { title: "Admin Services" };

export default function AdminServicesPage() {
  return <AdminShell title="Services" description="Manage services, packages, inclusions, exclusions, process steps and area pricing."><div className="rounded-2xl border border-neutral-200 bg-white p-5">AC package editor foundation</div></AdminShell>;
}
