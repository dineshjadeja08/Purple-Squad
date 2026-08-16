import Link from "next/link";
import { SimplePage } from "@/components/common/simple-page";

export const metadata = { title: "Partner" };

export default function PartnerPage() {
  return <SimplePage title="Grow your business with Purple Squad" description="Get verified service requests, manage jobs and grow your earnings."><Link href="/partner/dashboard" className="inline-flex h-11 items-center rounded-[10px] bg-violet-700 px-5 text-sm font-semibold text-white">Open Partner Dashboard</Link></SimplePage>;
}
