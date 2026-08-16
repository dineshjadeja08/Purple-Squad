"use client";

import Image from "next/image";
import { CheckCircle2, Clock, ShieldCheck, X } from "lucide-react";
import type { ServicePackage } from "@/types";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/stores/cart.store";
import { RatingDisplay } from "@/components/services/rating-display";

export function ServiceDetailsDrawer({ service, onClose }: { service: ServicePackage | null; onClose: () => void }) {
  const addService = useCartStore((state) => state.addService);
  if (!service) return null;
  const price = service.discountedPrice ?? service.price;

  return (
    <div className="fixed inset-0 z-50 bg-black/35" role="dialog" aria-modal="true" aria-labelledby="service-details-title">
      <div className="absolute inset-x-0 bottom-0 max-h-[92vh] overflow-y-auto rounded-t-lg bg-white shadow-2xl lg:inset-y-0 lg:left-auto lg:right-0 lg:w-[560px] lg:rounded-l-lg lg:rounded-tr-none">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-neutral-100 bg-white/95 p-5 backdrop-blur">
          <h2 id="service-details-title" className="text-lg font-semibold text-neutral-950">Service details</h2>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close service details"><X className="h-5 w-5" /></Button>
        </div>
        <div className="space-y-6 p-5 pb-28">
          <div className="relative h-56 overflow-hidden rounded-lg bg-neutral-100">
            <Image src={service.images[0]} alt={`${service.name} preview`} fill sizes="520px" className="object-cover" />
          </div>
          <div>
            <RatingDisplay rating={service.rating} count={service.reviewCount} />
            <h3 className="mt-3 text-2xl font-bold tracking-tight text-neutral-950">{service.name}</h3>
            <p className="mt-2 text-sm leading-6 text-neutral-600">{service.description}</p>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-neutral-600">
              <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" />{service.duration}</span>
              <span className="text-lg font-bold text-neutral-950">{formatCurrency(price)}</span>
              {service.discountedPrice ? <span className="text-neutral-400 line-through">{formatCurrency(service.price)}</span> : null}
            </div>
          </div>
          <Section title="What's included" items={service.included} positive />
          <Section title="What's excluded" items={service.excluded} />
          <Section title="Service process" items={service.process} numbered />
          <div className="rounded-lg border border-violet-100 bg-violet-50 p-4">
            <div className="flex gap-3">
              <ShieldCheck className="h-5 w-5 text-violet-700" aria-hidden />
              <div>
                <p className="font-semibold text-neutral-950">Warranty</p>
                <p className="mt-1 text-sm leading-6 text-neutral-600">{service.warranty}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-neutral-100 bg-white p-4 lg:absolute">
          <Button className="w-full" size="lg" onClick={() => addService(service)}>Add to cart • {formatCurrency(price)}</Button>
        </div>
      </div>
    </div>
  );
}

function Section({ title, items, positive, numbered }: { title: string; items: string[]; positive?: boolean; numbered?: boolean }) {
  return (
    <section>
      <h4 className="font-semibold text-neutral-950">{title}</h4>
      <ul className="mt-3 space-y-2 text-sm text-neutral-600">
        {items.map((item, index) => (
          <li key={item} className="flex gap-2">
            {numbered ? <span className="font-semibold text-violet-700">{index + 1}.</span> : positive ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" /> : <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-300" />}
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
