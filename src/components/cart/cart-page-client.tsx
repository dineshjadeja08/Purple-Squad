"use client";

import Link from "next/link";
import { servicePackages } from "@/data/services";
import { Button } from "@/components/ui/button";
import { CartItem } from "@/components/cart/cart-item";
import { CartSummary } from "@/components/cart/cart-summary";
import { EmptyState } from "@/components/common/empty-state";
import { useCartStore } from "@/stores/cart.store";

export function CartPageClient() {
  const items = useCartStore((state) => state.items);
  const addService = useCartStore((state) => state.addService);

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <div className="enterprise-panel p-5">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-violet-700">Service cart</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-950">Review your selected services</h1>
        <p className="mt-2 text-neutral-500">Confirm service packages, warranty coverage and transparent pricing before checkout.</p>
      </div>
      {items.length ? (
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-4">{items.map((item) => <CartItem key={item.serviceId} item={item} />)}</div>
          <div className="lg:sticky lg:top-24 lg:self-start"><CartSummary /></div>
        </div>
      ) : (
        <div className="mt-8">
          <EmptyState title="Your cart is empty" description="Find the right service for your home." />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {servicePackages.slice(0, 3).map((service) => (
              <article key={service.id} className="enterprise-card p-5">
                <h2 className="font-semibold text-neutral-950">{service.name}</h2>
                <p className="mt-2 text-sm text-neutral-500">{service.shortDescription}</p>
                <div className="mt-4 flex gap-2">
                  <Button variant="outline" onClick={() => addService(service)}>Add</Button>
                  <Link href="/services/ac-services" className="inline-flex h-11 items-center rounded-lg px-3 text-sm font-semibold text-violet-700">Browse</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
