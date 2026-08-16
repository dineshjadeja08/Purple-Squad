import { CheckoutShell } from "@/components/checkout/checkout-shell";
import { PaymentClient } from "@/components/checkout/payment-client";

export const metadata = { title: "Payment" };

export default function CheckoutPaymentPage() {
  return (
    <CheckoutShell current={4}>
      <div className="rounded-3xl border border-neutral-200 bg-white p-5 md:p-6">
        <h1 className="text-2xl font-bold tracking-tight text-neutral-950">Payment</h1>
        <p className="mt-2 text-sm text-neutral-500">Choose how you want to pay for your Purple Squad booking.</p>
        <div className="mt-6"><PaymentClient /></div>
      </div>
    </CheckoutShell>
  );
}
