import { JobCard, PartnerShell } from "@/components/partner/partner-shell";

export default function PartnerJobsPage() {
  return <PartnerShell title="Assigned Jobs" description="Accept and progress your Purple Squad jobs."><div className="grid gap-4"><JobCard /><JobCard status="On the way" /></div></PartnerShell>;
}
