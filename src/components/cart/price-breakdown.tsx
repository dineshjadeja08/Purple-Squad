"use client";

import { coupons } from "@/data/coupons";
import { calculateCartTotals } from "@/lib/pricing";
import { formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/stores/cart.store";
import { useCheckoutStore } from "@/stores/checkout.store";

export function PriceBreakdown() {
  const items = useCartStore((state) => state.items);
  const couponCode = useCheckoutStore((state) => state.couponCode);
  const coupon = coupons.find((item) => item.code === couponCode);
  const totals = calculateCartTotals(items, coupon);

  return (
    <div className="space-y-2 text-sm">
      <Row label="Item total" value={formatCurrency(totals.itemTotal)} />
      <Row label="Discount" value={`-${formatCurrency(totals.packageDiscount)}`} tone="green" />
      <Row label="Visit/inspection fee" value={formatCurrency(totals.visitFee)} />
      <Row label="Coupon discount" value={`-${formatCurrency(totals.couponDiscount)}`} tone="green" />
      <Row label="Taxes" value={formatCurrency(totals.tax)} />
      <div className="flex justify-between border-t border-neutral-100 pt-3 text-base font-bold text-neutral-950">
        <span>Grand total</span>
        <span>{formatCurrency(totals.grandTotal)}</span>
      </div>
    </div>
  );
}

function Row({ label, value, tone }: { label: string; value: string; tone?: "green" }) {
  return <div className={`flex justify-between ${tone === "green" ? "text-green-700" : "text-neutral-500"}`}><span>{label}</span><span>{value}</span></div>;
}
