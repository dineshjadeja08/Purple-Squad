import Link from "next/link";
import { CheckoutShell } from "@/components/checkout/checkout-shell";
import { CheckoutReview } from "@/components/checkout/review-components";

export const metadata = { title: "Review Booking" };

export default function CheckoutReviewPage() {
  return (
    <CheckoutShell current={3} nextHref="/checkout/payment" nextLabel="Proceed to Payment">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-950">Review booking</h1>
        <p className="mt-2 text-sm text-neutral-500">Check every detail before payment.</p>
        <div className="mt-6"><CheckoutReview /></div>
        <Link href="/checkout/payment" className="mt-6 hidden h-11 items-center justify-center rounded-[10px] bg-violet-700 px-5 text-sm font-semibold text-white md:inline-flex">Proceed to Payment</Link>
      </div>
    </CheckoutShell>
  );
}
