"use client";

import Image from "next/image";
import { Minus, Plus, ShieldCheck, Trash2 } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/stores/cart.store";
import type { CartLine } from "@/types";

export function CartItem({ item }: { item: CartLine }) {
  const { increase, decrease, removeService } = useCartStore();
  return (
    <article className="enterprise-card p-4">
      <div className="grid gap-4 sm:grid-cols-[96px_1fr_auto]">
        <div className="relative h-24 overflow-hidden rounded-lg bg-neutral-100">
          <Image src={item.thumbnail} alt={`${item.serviceName} thumbnail`} fill sizes="96px" className="object-cover" />
        </div>
        <div>
          <h2 className="font-semibold text-neutral-950">{item.serviceName}</h2>
          <p className="mt-1 text-sm text-neutral-500">{item.duration ?? "45-60 mins"} • Package service</p>
          <p className="mt-2 text-sm font-semibold text-neutral-950">{formatCurrency(item.unitPrice)}</p>
          {item.warranty ? <p className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-green-700"><ShieldCheck className="h-3.5 w-3.5" /> Warranty included</p> : null}
        </div>
        <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
          <button type="button" onClick={() => removeService(item.serviceId)} className="text-neutral-500 hover:text-red-600" aria-label={`Remove ${item.serviceName}`}><Trash2 className="h-4 w-4" /></button>
          <div className="inline-flex items-center rounded-lg border border-neutral-200">
            <button type="button" onClick={() => decrease(item.serviceId)} className="grid h-9 w-9 place-items-center" aria-label={`Decrease ${item.serviceName}`}><Minus className="h-4 w-4" /></button>
            <span className="w-9 text-center text-sm font-semibold">{item.quantity}</span>
            <button type="button" onClick={() => increase(item.serviceId)} className="grid h-9 w-9 place-items-center" aria-label={`Increase ${item.serviceName}`}><Plus className="h-4 w-4" /></button>
          </div>
        </div>
      </div>
    </article>
  );
}
