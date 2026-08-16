"use client";

import { useState } from "react";
import Link from "next/link";
import { BookingTimeline } from "@/components/account/booking-timeline";
import { TechnicianCard } from "@/components/account/technician-card";
import { trackingSchema } from "@/schemas/customer.schema";
import { useBookingStore } from "@/stores/booking.store";

export function TrackBookingClient() {
  const [bookingNumber, setBookingNumber] = useState("");
  const [mobile, setMobile] = useState("");
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");
  const bookings = useBookingStore((state) => state.bookings);
  const booking = bookings.find((item) => item.bookingNumber.toLowerCase() === bookingNumber.toLowerCase() && item.address.mobile === mobile);

  function search() {
    const valid = trackingSchema.safeParse({ bookingNumber, mobile });
    if (!valid.success) {
      setError(valid.error.issues[0]?.message ?? "Check the booking details");
      setSearched(false);
      return;
    }
    setError("");
    setSearched(true);
  }

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-neutral-950">Track Booking</h1>
      <p className="mt-2 text-neutral-500">Enter your booking ID and mobile number to see the latest status.</p>
      <section className="mt-6 grid gap-3 rounded-3xl border border-neutral-200 bg-white p-5 md:grid-cols-[1fr_1fr_auto]">
        <label className="text-sm font-semibold text-neutral-800">Booking ID<input value={bookingNumber} onChange={(event) => setBookingNumber(event.target.value)} placeholder="PS-260816-1048" className="mt-2 h-11 w-full rounded-xl border border-neutral-200 px-3 font-normal outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100" /></label>
        <label className="text-sm font-semibold text-neutral-800">Mobile Number<input value={mobile} onChange={(event) => setMobile(event.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="9876543242" className="mt-2 h-11 w-full rounded-xl border border-neutral-200 px-3 font-normal outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100" /></label>
        <button onClick={search} className="h-11 self-end rounded-[10px] bg-violet-700 px-5 text-sm font-semibold text-white">Track Booking</button>
      </section>
      {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
      {searched && !booking ? <div className="mt-6 rounded-2xl border border-neutral-200 bg-white p-6"><h2 className="font-semibold text-neutral-950">We could not find that booking.</h2><p className="mt-2 text-sm text-neutral-500">Check the booking ID and mobile number.</p></div> : null}
      {searched && booking ? (
        <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_320px]">
          <section className="rounded-2xl border border-neutral-200 bg-white p-5"><h2 className="font-semibold text-neutral-950">Tracking timeline</h2><div className="mt-4"><BookingTimeline status={booking.bookingStatus} /></div><Link href={`/account/bookings/${booking.id}`} className="mt-5 inline-flex h-10 items-center rounded-[10px] bg-violet-700 px-4 text-sm font-semibold text-white">View details</Link></section>
          <TechnicianCard technician={booking.technician} />
        </div>
      ) : null}
    </main>
  );
}
