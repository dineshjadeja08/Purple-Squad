import Link from "next/link";
import { CheckoutShell } from "@/components/checkout/checkout-shell";
import { ProblemDetailsForm } from "@/components/checkout/details-components";

export const metadata = { title: "Problem Details" };

export default function CheckoutDetailsPage() {
  return (
    <CheckoutShell current={2} nextHref="/checkout/review">
      <div className="rounded-3xl border border-neutral-200 bg-white p-5 md:p-6">
        <h1 className="text-2xl font-bold tracking-tight text-neutral-950">Tell us a little more</h1>
        <p className="mt-2 text-sm text-neutral-500">This helps the professional prepare for your service.</p>
        <div className="mt-6"><ProblemDetailsForm /></div>
        <Link href="/checkout/review" className="mt-6 hidden h-11 items-center justify-center rounded-[10px] bg-violet-700 px-5 text-sm font-semibold text-white md:inline-flex">Continue</Link>
      </div>
    </CheckoutShell>
  );
}
