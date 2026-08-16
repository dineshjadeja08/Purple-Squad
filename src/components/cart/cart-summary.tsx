"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { getCartTotals, useCartStore } from "@/stores/cart.store";
import { CouponInput } from "@/components/cart/coupon-input";
import { PriceBreakdown } from "@/components/cart/price-breakdown";

export function CartSummary({ compact = false }: { compact?: boolean }) {
  const { items } = useCartStore();
  const totals = getCartTotals(items);

  if (items.length === 0) {
    return (
      <div className="enterprise-card p-5">
        <ShoppingBag className="h-7 w-7 text-violet-700" aria-hidden />
        <h3 className="mt-4 text-base font-semibold text-neutral-950">Your cart is empty</h3>
        <p className="mt-1 text-sm leading-6 text-neutral-500">Add a service to see transparent pricing and checkout details.</p>
      </div>
    );
  }

  return (
    <aside className="enterprise-panel p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-neutral-950">Cart</h3>
        <span className="text-sm text-neutral-500">{totals.count} services</span>
      </div>
      <div className="mt-4 space-y-3">
        {items.map((item) => (
          <div key={item.serviceId} className="flex justify-between gap-3 border-b border-neutral-100 pb-3 text-sm last:border-b-0">
            <span className="font-medium text-neutral-700">{item.quantity} × {item.serviceName}</span>
            <span className="font-semibold text-neutral-950">{formatCurrency(item.unitPrice * item.quantity)}</span>
          </div>
        ))}
      </div>
      {!compact ? <div className="mt-4"><CouponInput /></div> : null}
      <div className="mt-4"><PriceBreakdown /></div>
      {!compact ? (
        <Link href="/login?redirect=/checkout/address" className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-lg bg-violet-700 px-4 text-sm font-semibold text-white hover:bg-violet-800">
          Checkout
        </Link>
      ) : null}
    </aside>
  );
}

export function MobileCartBar() {
  const items = useCartStore((state) => state.items);
  const totals = getCartTotals(items);
  if (!items.length) return null;
  return (
    <div className="fixed inset-x-0 bottom-16 z-30 px-4 lg:hidden">
      <div className="mx-auto flex max-w-md items-center justify-between rounded-lg bg-neutral-950 p-3 text-white shadow-2xl">
        <span className="text-sm font-semibold">{totals.count} services • {formatCurrency(totals.total)}</span>
        <Link href="/cart" className="inline-flex h-9 items-center rounded-lg bg-white px-3 text-sm font-semibold text-neutral-950 hover:bg-neutral-100">View cart</Link>
      </div>
    </div>
  );
}
