import { AdminShell } from "@/components/admin/admin-shell";

export const metadata = { title: "Admin Technicians" };

export default function AdminTechniciansPage() {
  return <AdminShell title="Technicians" description="Manage verified professionals, skills, service areas and workload."><div className="rounded-2xl border border-neutral-200 bg-white p-5">Arun Kumar • Active • AC Services • Tirupattur</div></AdminShell>;
}
