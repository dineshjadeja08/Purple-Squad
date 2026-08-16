import Link from "next/link";
import { AddressSelector } from "@/components/checkout/address-components";
import { CheckoutShell } from "@/components/checkout/checkout-shell";

export const metadata = { title: "Checkout Address" };

export default function CheckoutAddressPage() {
  return (
    <CheckoutShell current={0} nextHref="/checkout/schedule">
      <div className="rounded-3xl border border-neutral-200 bg-white p-5 md:p-6">
        <h1 className="text-2xl font-bold tracking-tight text-neutral-950">Select address</h1>
        <p className="mt-2 text-sm text-neutral-500">Choose where the professional should arrive.</p>
        <div className="mt-6"><AddressSelector /></div>
        <Link href="/checkout/schedule" className="mt-6 hidden h-11 items-center justify-center rounded-[10px] bg-violet-700 px-5 text-sm font-semibold text-white md:inline-flex">Continue</Link>
      </div>
    </CheckoutShell>
  );
}
