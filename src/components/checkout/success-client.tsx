"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { formatBookingDate, formatCurrency } from "@/lib/utils";
import { useBookingStore } from "@/stores/booking.store";

export function SuccessClient() {
  const params = useSearchParams();
  const bookingNumber = params.get("booking");
  const booking = useBookingStore((state) => state.bookings.find((item) => item.bookingNumber === bookingNumber));
  return (
    <main className="mx-auto grid w-full max-w-4xl flex-1 place-items-center px-4 py-12 text-center sm:px-6">
      <section className="w-full rounded-3xl border border-neutral-200 bg-white p-6 shadow-[0_20px_60px_rgba(17,17,17,0.07)]">
        <CheckCircle2 className="mx-auto h-14 w-14 text-green-600" />
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-neutral-950">Booking confirmed</h1>
        <p className="mx-auto mt-2 max-w-lg text-neutral-500">Your Purple Squad professional will arrive at the selected time.</p>
        {booking ? (
          <div className="mx-auto mt-6 max-w-md rounded-2xl bg-neutral-50 p-5 text-left">
            <p className="text-sm text-neutral-500">Booking ID</p>
            <p className="text-xl font-bold text-neutral-950">{booking.bookingNumber}</p>
            <p className="mt-4 font-semibold text-neutral-950">{booking.items.map((item) => item.serviceName).join(", ")}</p>
            <p className="mt-2 text-sm text-neutral-600">{formatBookingDate(booking.scheduledDate)} • {booking.scheduledSlot.startTime}</p>
            <p className="mt-2 text-sm text-neutral-600">{booking.address.type} • {booking.address.city}</p>
            <p className="mt-2 text-sm font-semibold text-neutral-950">{formatCurrency(booking.total)}</p>
          </div>
        ) : null}
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href={`/account/bookings/${booking?.id ?? "booking-demo-upcoming"}`} className="inline-flex h-11 items-center justify-center rounded-[10px] bg-violet-700 px-5 text-sm font-semibold text-white">Track Booking</Link>
          <Link href="/account/bookings" className="inline-flex h-11 items-center justify-center rounded-[10px] border border-neutral-200 px-5 text-sm font-semibold text-neutral-700">View My Bookings</Link>
          <Link href="/" className="inline-flex h-11 items-center justify-center rounded-[10px] px-5 text-sm font-semibold text-neutral-500">Back to Home</Link>
        </div>
      </section>
    </main>
  );
}
