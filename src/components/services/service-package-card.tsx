"use client";

import Image from "next/image";
import { Clock, Plus } from "lucide-react";
import type { ServicePackage } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/stores/cart.store";
import { RatingDisplay } from "@/components/services/rating-display";

export function ServicePackageCard({ service, onDetails }: { service: ServicePackage; onDetails: (service: ServicePackage) => void }) {
  const addService = useCartStore((state) => state.addService);
  const cartItem = useCartStore((state) => state.items.find((item) => item.serviceId === service.id));
  const price = service.discountedPrice ?? service.price;

  return (
    <article className="enterprise-card p-4 transition hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-[0_18px_45px_rgba(15,23,42,0.08)]">
      <div className="grid gap-4 sm:grid-cols-[140px_1fr_auto]">
        <button type="button" onClick={() => onDetails(service)} className="relative h-36 overflow-hidden rounded-lg bg-neutral-100 sm:h-full" aria-label={`View details for ${service.name}`}>
          <Image src={service.thumbnail} alt={`${service.name} technician service`} fill sizes="(max-width: 640px) 100vw, 160px" className="object-cover" />
        </button>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            {service.popular ? <Badge>Popular</Badge> : null}
            <RatingDisplay rating={service.rating} count={service.reviewCount} />
          </div>
          <button type="button" onClick={() => onDetails(service)} className="mt-3 text-left text-lg font-semibold text-neutral-950 hover:text-violet-700">
            {service.name}
          </button>
          <p className="mt-1 text-sm leading-6 text-neutral-500">{service.shortDescription}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-neutral-600">
            <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" />{service.duration}</span>
            <span className="font-semibold text-neutral-950">{formatCurrency(price)}</span>
            {service.discountedPrice ? <span className="text-neutral-400 line-through">{formatCurrency(service.price)}</span> : null}
          </div>
          <ul className="mt-3 grid gap-1 text-sm text-neutral-600 sm:grid-cols-2">
            {service.benefits.slice(0, 3).map((benefit) => <li key={benefit} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />{benefit}</li>)}
          </ul>
        </div>
        <div className="flex items-center sm:items-start">
          <Button onClick={() => addService(service)} variant={cartItem ? "secondary" : "primary"} className="w-full sm:w-auto">
            <Plus className="h-4 w-4" /> {cartItem ? `Added (${cartItem.quantity})` : "Add"}
          </Button>
        </div>
      </div>
    </article>
  );
}
