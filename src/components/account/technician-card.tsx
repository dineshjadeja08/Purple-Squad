import { MessageCircle, Phone, ShieldCheck, Star } from "lucide-react";
import type { Technician } from "@/types";

export function TechnicianCard({ technician }: { technician?: Technician }) {
  if (!technician) return <div className="rounded-2xl border border-neutral-200 bg-white p-5 text-sm text-neutral-500">Professional assignment is in progress.</div>;
  return (
    <article className="rounded-2xl border border-neutral-200 bg-white p-5">
      <h3 className="font-semibold text-neutral-950">{technician.name}</h3>
      <p className="mt-2 flex items-center gap-1 text-sm text-neutral-600"><Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {technician.rating} • {technician.completedJobs} services completed</p>
      <p className="mt-2 flex items-center gap-1 text-sm font-semibold text-violet-700"><ShieldCheck className="h-4 w-4" /> Purple Squad Verified</p>
      <div className="mt-4 flex gap-2"><a href={`tel:${technician.phone}`} className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-neutral-200 px-3 text-sm font-semibold"><Phone className="h-4 w-4" /> Call</a><a href="#" className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-neutral-200 px-3 text-sm font-semibold"><MessageCircle className="h-4 w-4" /> WhatsApp</a></div>
    </article>
  );
}
