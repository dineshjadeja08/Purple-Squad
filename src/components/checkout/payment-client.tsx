"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { coupons } from "@/data/coupons";
import { Button } from "@/components/ui/button";
import { calculateCartTotals } from "@/lib/pricing";
import { allowDevMockPayment } from "@/lib/supabase/env";
import { formatCurrency } from "@/lib/utils";
import { bookingService } from "@/services/booking.service";
import { paymentService } from "@/services/payment.service";
import { useAuthStore } from "@/stores/auth.store";
import { useBookingStore } from "@/stores/booking.store";
import { useCartStore } from "@/stores/cart.store";
import { useCheckoutStore } from "@/stores/checkout.store";
import type { PaymentMethod } from "@/types";

const methods: Array<{ id: PaymentMethod; title: string; text: string }> = [
  { id: "upi", title: "UPI", text: "Secure payment will be processed through Razorpay." },
  { id: "card", title: "Cards", text: "Mock card option. No card number is collected." },
  { id: "netbanking", title: "Net Banking", text: "Mock bank redirect for future Razorpay flow." },
  { id: "pay_after_service", title: "Pay After Service", text: "Pay after the professional completes the service." },
];

export function PaymentClient() {
  const [processing, setProcessing] = useState(false);
  const [failure, setFailure] = useState(false);
  const [devFail, setDevFail] = useState(false);
  const checkout = useCheckoutStore();
  const setPaymentMethod = useCheckoutStore((state) => state.setPaymentMethod);
  const resetCheckout = useCheckoutStore((state) => state.resetCheckout);
  const items = useCartStore((state) => state.items);
  const clear = useCartStore((state) => state.clear);
  const user = useAuthStore((state) => state.user);
  const addBooking = useBookingStore((state) => state.addBooking);
  const router = useRouter();
  const coupon = coupons.find((item) => item.code === checkout.couponCode);
  const totals = calculateCartTotals(items, coupon);
  const devMockPaymentAllowed = allowDevMockPayment();

  async function pay() {
    if (!checkout.paymentMethod || !checkout.selectedAddress || !checkout.selectedDate || !checkout.selectedSlot || !user) return;
    setProcessing(true);
    setFailure(false);
    let payment: { status: "failed" | "success" };
    try {
      await paymentService.createPaymentIntent(totals.grandTotal, checkout.paymentMethod);
      payment = await paymentService.simulatePayment(devFail);
    } catch {
      setProcessing(false);
      setFailure(true);
      return;
    }
    if (payment.status === "failed") {
      setProcessing(false);
      setFailure(true);
      return;
    }
    const booking = await bookingService.createBooking({
      customerId: user.id,
      items,
      address: checkout.selectedAddress,
      scheduledDate: checkout.selectedDate,
      scheduledSlot: checkout.selectedSlot,
      issueTypes: checkout.issueTypes,
      customerNotes: checkout.notes,
      attachments: checkout.attachmentsMetadata,
      coupon,
      paymentMethod: checkout.paymentMethod,
    });
    addBooking(booking);
    clear();
    resetCheckout();
    router.push(`/checkout/success?booking=${booking.bookingNumber}`);
  }


  return (
    <div className="space-y-5">
      <div className="grid gap-3">
        {methods.map((method) => (
          <button key={method.id} type="button" onClick={() => setPaymentMethod(method.id)} className={`rounded-2xl border p-4 text-left ${checkout.paymentMethod === method.id ? "border-violet-700 bg-violet-50" : "border-neutral-200 bg-white"}`}>
            <span className="block font-semibold text-neutral-950">{method.title}</span>
            <span className="mt-1 block text-sm text-neutral-500">{method.text}</span>
          </button>
        ))}
      </div>
      {devMockPaymentAllowed ? <label className="flex items-center gap-2 text-sm text-neutral-600"><input type="checkbox" checked={devFail} onChange={(event) => setDevFail(event.target.checked)} /> Simulate payment failure</label> : null}
      {failure ? <div className="rounded-2xl border border-red-100 bg-red-50 p-4"><p className="font-semibold text-red-700">Payment could not be completed.</p><p className="mt-1 text-sm text-neutral-600">Your booking has not been charged.</p></div> : null}
      <Button className="w-full" onClick={pay} disabled={!checkout.paymentMethod || processing}>{processing ? "Processing payment..." : `Pay ${formatCurrency(totals.grandTotal)}`}</Button>
    </div>
  );
}
