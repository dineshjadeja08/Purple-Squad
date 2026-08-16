import { formatCurrency } from "@/lib/utils";

export const metadata = { title: "Invoice" };

export default function InvoicePage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6 print:px-0">
      <section className="rounded-3xl border border-neutral-200 bg-white p-8 print:border-0">
        <p className="text-sm font-semibold text-violet-700">Purple Squad</p>
        <h1 className="mt-2 text-3xl font-bold text-neutral-950">Invoice</h1>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div><p className="text-sm text-neutral-500">Invoice number</p><p className="font-semibold">PS-INV-260816-0012</p></div>
          <div><p className="text-sm text-neutral-500">Booking number</p><p className="font-semibold">PS-260816-1048</p></div>
          <div><p className="text-sm text-neutral-500">Customer</p><p className="font-semibold">Dinesh Kumar</p></div>
          <div><p className="text-sm text-neutral-500">Payment status</p><p className="font-semibold">Pending / Paid</p></div>
        </div>
        <div className="mt-8 border-t border-neutral-100 pt-5">
          <div className="flex justify-between"><span>AC Foam Jet Service</span><span>{formatCurrency(799)}</span></div>
          <div className="mt-4 flex justify-between border-t border-neutral-100 pt-4 text-lg font-bold"><span>Total</span><span>{formatCurrency(839)}</span></div>
        </div>
      </section>
    </main>
  );
}
