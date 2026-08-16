"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { LockKeyhole, ShieldCheck } from "lucide-react";
import { CheckoutStepper } from "@/components/checkout/checkout-stepper";
import { CartSummary } from "@/components/cart/cart-summary";
import { getCartTotals, useCartStore } from "@/stores/cart.store";
import { useAuthStore } from "@/stores/auth.store";
import { formatCurrency } from "@/lib/utils";

export function CheckoutShell({ current, children, nextHref, nextLabel = "Continue", canContinue = true }: { current: number; children: React.ReactNode; nextHref?: string; nextLabel?: string; canContinue?: boolean }) {
  const items = useCartStore((state) => state.items);
  const totals = getCartTotals(items);
  const user = useAuthStore((state) => state.user);
  const router = useRouter();

  useEffect(() => {
    if (!items.length) router.replace("/cart");
    if (!user) router.replace(`/login?redirect=/checkout/address`);
  }, [items.length, router, user]);

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 pb-28 sm:px-6 lg:px-8">
      <div className="mb-6 enterprise-panel p-5">
        <div className="grid gap-5 lg:grid-cols-[1fr_360px] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-violet-700">Secure checkout</p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-neutral-950">Confirm your service details</h1>
            <p className="mt-2 text-sm leading-6 text-neutral-600">Transparent pricing, protected payment flow and support-ready booking history.</p>
          </div>
          <div className="grid gap-2 text-sm text-neutral-600 sm:grid-cols-2 lg:grid-cols-1">
            <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-600" /> Verified professionals</span>
            <span className="inline-flex items-center gap-2"><LockKeyhole className="h-4 w-4 text-violet-700" /> Server-validated payments</span>
          </div>
        </div>
      </div>
      <CheckoutStepper current={current} />
      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
        <section className="min-w-0">{children}</section>
        <aside className="hidden lg:block lg:sticky lg:top-24 lg:self-start"><CartSummary /></aside>
      </div>
      {nextHref ? (
        <div className="fixed inset-x-0 bottom-16 z-30 border-t border-neutral-200 bg-white p-4 shadow-[0_-12px_40px_rgba(15,23,42,0.08)] md:bottom-0 lg:hidden">
          <div className="mx-auto flex max-w-md items-center justify-between gap-4">
            <span className="font-bold text-neutral-950">{formatCurrency(totals.total)}</span>
            {canContinue ? <Link href={nextHref} className="inline-flex h-11 items-center rounded-lg bg-violet-700 px-5 text-sm font-semibold text-white">{nextLabel}</Link> : <button disabled className="h-11 rounded-lg bg-neutral-200 px-5 text-sm font-semibold text-neutral-400">{nextLabel}</button>}
          </div>
        </div>
      ) : null}
    </main>
  );
}
