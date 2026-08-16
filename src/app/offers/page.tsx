import { offers } from "@/data/offers";
import { Badge } from "@/components/ui/badge";
import { SimplePage } from "@/components/common/simple-page";

export const metadata = { title: "Offers" };

export default function OffersPage() {
  return <SimplePage title="Offers" description="Current Purple Squad offers are data-driven and ready for backend activation.">
    <div className="grid gap-4 md:grid-cols-3">{offers.map((offer) => <article key={offer.id} className="rounded-2xl border border-neutral-200 bg-white p-5"><Badge>{offer.label}</Badge><h2 className="mt-4 font-semibold text-neutral-950">{offer.title}</h2><p className="mt-2 text-sm text-neutral-500">{offer.description}</p></article>)}</div>
  </SimplePage>;
}
