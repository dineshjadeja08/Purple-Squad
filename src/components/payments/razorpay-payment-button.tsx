"use client";

import Script from "next/script";
import { useState } from "react";
import { createPaymentOrderAction, verifyPaymentAction } from "@/app/actions/payment.actions";
import { Button } from "@/components/ui/button";

type RazorpayCheckout = new (options: Record<string, unknown>) => { open: () => void };

export function RazorpayPaymentButton({ bookingId }: { bookingId: string }) {
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();

  async function startPayment() {
    setLoading(true);
    setError(undefined);
    const order = await createPaymentOrderAction(bookingId);
    if (!order.ok || !order.order) {
      setError(order.error ?? "Could not create payment order.");
      setLoading(false);
      return;
    }
    const Razorpay = (window as typeof window & { Razorpay?: RazorpayCheckout }).Razorpay;
    if (!Razorpay) {
      setError("Payment checkout could not be loaded.");
      setLoading(false);
      return;
    }
    new Razorpay({
      key: order.order.keyId,
      amount: order.order.amount,
      currency: order.order.currency,
      name: "Purple Squad",
      description: "Home service booking payment",
      order_id: order.order.id,
      handler: async (response: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => {
        const verified = await verifyPaymentAction({
          orderId: response.razorpay_order_id,
          paymentId: response.razorpay_payment_id,
          signature: response.razorpay_signature,
        });
        setLoading(false);
        if (!verified.ok) {
          setError(verified.error ?? "Payment verification failed.");
          return;
        }
        window.location.reload();
      },
      modal: {
        ondismiss: () => setLoading(false),
      },
    }).open();
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" onLoad={() => setReady(true)} />
      <Button onClick={startPayment} disabled={!ready || loading} className="w-full">
        {loading ? "Processing payment..." : "Pay securely with Razorpay"}
      </Button>
      {error ? <p className="mt-2 text-sm text-red-600">{error}</p> : null}
    </>
  );
}
