"use client";

import Link from "next/link";
import { coupons } from "@/data/coupons";
import { PriceBreakdown } from "@/components/cart/price-breakdown";
import { formatBookingDate } from "@/lib/utils";
import { useCartStore } from "@/stores/cart.store";
import { useCheckoutStore } from "@/stores/checkout.store";

export function CheckoutReview() {
  const items = useCartStore((state) => state.items);
  const checkout = useCheckoutStore();
  const coupon = coupons.find((item) => item.code === checkout.couponCode);
  return (
    <div className="space-y-4">
      <ReviewSection title="Services" edit="/cart">{items.map((item) => <p key={item.serviceId} className="text-sm text-neutral-600">{item.quantity} × {item.serviceName}</p>)}</ReviewSection>
      <ReviewSection title="Address" edit="/checkout/address"><p className="text-sm text-neutral-600">{checkout.selectedAddress?.type}<br />{checkout.selectedAddress?.house}, {checkout.selectedAddress?.street}<br />{checkout.selectedAddress?.city}, {checkout.selectedAddress?.state}</p></ReviewSection>
      <ReviewSection title="Schedule" edit="/checkout/schedule"><p className="text-sm text-neutral-600">{checkout.selectedDate ? formatBookingDate(checkout.selectedDate) : "Not selected"}<br />{checkout.selectedSlot?.startTime}</p></ReviewSection>
      <ReviewSection title="Problem details" edit="/checkout/details"><p className="text-sm text-neutral-600">{checkout.issueTypes.join(", ") || "No issue selected"}<br />{checkout.notes || "No notes added"}</p></ReviewSection>
      <ReviewSection title="Price details" edit="/cart"><PriceBreakdown />{coupon ? <p className="mt-2 text-sm text-green-700">{coupon.code} applied</p> : null}</ReviewSection>
    </div>
  );
}

function ReviewSection({ title, edit, children }: { title: string; edit: string; children: React.ReactNode }) {
  return (
    <section className="enterprise-card p-5">
      <div className="mb-3 flex items-center justify-between"><h2 className="font-semibold text-neutral-950">{title}</h2><Link href={edit} className="text-sm font-semibold text-violet-700">Edit</Link></div>
      {children}
    </section>
  );
}
