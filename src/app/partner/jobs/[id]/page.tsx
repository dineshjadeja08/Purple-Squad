import { PartnerShell } from "@/components/partner/partner-shell";

const actions = ["Accept Job", "Start Travel", "Mark Arrived", "Start Service", "Complete Service"];

export default function PartnerJobDetailPage() {
  return (
    <PartnerShell title="AC Foam Jet Service" description="PS-260816-1048 • 10:30 AM • Tirupattur">
      <div className="space-y-4">
        <section className="enterprise-card p-5"><h2 className="font-semibold">Customer and address</h2><p className="mt-2 text-sm text-neutral-500">Dinesh • Housing Board Road • Tirupattur</p></section>
        <section className="enterprise-card p-5"><h2 className="font-semibold">Issue details</h2><p className="mt-2 text-sm text-neutral-500">Not cooling. AC is running but room is not cooling properly.</p></section>
        <section className="enterprise-card p-5"><h2 className="font-semibold">Service checklist</h2><div className="mt-3 grid gap-2">{["Inspect", "Foam wash", "Drain check", "Final test"].map((item) => <label key={item} className="flex items-center gap-2 text-sm"><input type="checkbox" /> {item}</label>)}</div></section>
        <button className="h-12 w-full rounded-lg bg-violet-700 text-sm font-semibold text-white">{actions[0]}</button>
      </div>
    </PartnerShell>
  );
}
