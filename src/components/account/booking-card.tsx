"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { bookingStatusConfig } from "@/constants/booking-status";
import { servicePackages } from "@/data/services";
import { formatBookingDate, formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/stores/cart.store";
import type { Booking } from "@/types";

export function BookingCard({ booking }: { booking: Booking }) {
  const router = useRouter();
  const addService = useCartStore((state) => state.addService);
  const config = bookingStatusConfig[booking.bookingStatus];
  function bookAgain() {
    booking.items.forEach((item) => {
      const service = servicePackages.find((candidate) => candidate.id === item.serviceId);
      if (service) addService(service);
    });
    router.push("/cart");
  }
  return (
    <article className="enterprise-card p-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row">
        <div>
          <p className="text-sm font-semibold text-violet-700">{booking.bookingNumber}</p>
          <h2 className="mt-1 font-semibold text-neutral-950">{booking.items.map((item) => item.serviceName).join(", ")}</h2>
          <p className="mt-2 text-sm text-neutral-500">{formatBookingDate(booking.scheduledDate)} • {booking.scheduledSlot.startTime}</p>
          <p className="mt-2 text-sm font-semibold text-neutral-950">{formatCurrency(booking.total)}</p>
        </div>
        <div className="flex flex-wrap items-start gap-2 sm:justify-end">
          <span className="rounded-md bg-violet-50 px-3 py-2 text-sm font-semibold text-violet-800">{config.label}</span>
          <Link href={`/account/bookings/${booking.id}`} className="inline-flex h-10 items-center rounded-lg border border-neutral-200 px-3 text-sm font-semibold">View Details</Link>
          {booking.bookingStatus !== "cancelled" && booking.bookingStatus !== "service_completed" ? <Link href={`/account/bookings/${booking.id}`} className="inline-flex h-10 items-center rounded-lg bg-violet-700 px-3 text-sm font-semibold text-white">Track</Link> : null}
          {booking.bookingStatus === "service_completed" || booking.bookingStatus === "cancelled" ? <button onClick={bookAgain} className="inline-flex h-10 items-center rounded-lg border border-neutral-200 px-3 text-sm font-semibold">Book Again</button> : null}
        </div>
      </div>
    </article>
  );
}
