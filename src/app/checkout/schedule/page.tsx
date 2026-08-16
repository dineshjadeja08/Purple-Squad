import Link from "next/link";
import { CheckoutShell } from "@/components/checkout/checkout-shell";
import { DateSelector, TimeSlotSelector } from "@/components/checkout/schedule-components";

export const metadata = { title: "Checkout Schedule" };

export default function CheckoutSchedulePage() {
  return (
    <CheckoutShell current={1} nextHref="/checkout/details">
      <div className="rounded-3xl border border-neutral-200 bg-white p-5 md:p-6">
        <h1 className="text-2xl font-bold tracking-tight text-neutral-950">Choose date and time</h1>
        <p className="mt-2 text-sm text-neutral-500">Pick a slot that works for your day.</p>
        <div className="mt-6"><DateSelector /></div>
        <div className="mt-7"><TimeSlotSelector /></div>
        <Link href="/checkout/details" className="mt-6 hidden h-11 items-center justify-center rounded-[10px] bg-violet-700 px-5 text-sm font-semibold text-white md:inline-flex">Continue</Link>
      </div>
    </CheckoutShell>
  );
}
