import { JobCard, PartnerShell } from "@/components/partner/partner-shell";

export const metadata = { title: "Partner Dashboard" };

export default function PartnerDashboardPage() {
  return (
    <PartnerShell title="Today's Jobs" description="Large, fast actions for mobile technicians.">
      <div className="grid gap-4 sm:grid-cols-3"><Stat label="Today" value="3" /><Stat label="Upcoming" value="6" /><Stat label="Earnings" value="₹2,450" /></div>
      <div className="mt-6"><JobCard /></div>
    </PartnerShell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return <div className="enterprise-card p-4"><p className="text-sm text-neutral-500">{label}</p><p className="mt-1 text-2xl font-bold">{value}</p></div>;
}
