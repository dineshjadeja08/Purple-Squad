"use client";

import { useState } from "react";
import { Headphones, MessageCircle, Phone } from "lucide-react";
import { AccountLayout } from "@/components/account/account-layout";
import { AddressCard, AddressForm } from "@/components/checkout/address-components";
import { BookingCard } from "@/components/account/booking-card";
import { BookingTimeline } from "@/components/account/booking-timeline";
import { SupportCard } from "@/components/account/support-card";
import { NotificationCenter } from "@/components/account/notification-center";
import { SupportTicketForm } from "@/components/account/support-ticket-form";
import { TechnicianCard } from "@/components/account/technician-card";
import { DateSelector, TimeSlotSelector } from "@/components/checkout/schedule-components";
import { RazorpayPaymentButton } from "@/components/payments/razorpay-payment-button";
import { bookingStatusConfig } from "@/constants/booking-status";
import { formatBookingDate, formatCurrency } from "@/lib/utils";
import { useAddressStore } from "@/stores/address.store";
import { useAuthStore } from "@/stores/auth.store";
import { useBookingStore } from "@/stores/booking.store";
import { useCheckoutStore } from "@/stores/checkout.store";

export function AccountOverviewClient() {
  const user = useAuthStore((state) => state.user);
  const bookings = useBookingStore((state) => state.bookings);
  const upcoming = bookings.find((booking) => !["service_completed", "cancelled"].includes(booking.bookingStatus));
  const greeting = getGreeting();
  return (
    <AccountLayout>
      <div className="space-y-6">
        <div><h1 className="text-3xl font-bold tracking-tight text-neutral-950">{greeting}, {user?.name?.split(" ")[0] ?? "Dinesh"}</h1><p className="mt-2 text-neutral-500">Manage bookings, addresses and support in one place.</p></div>
        {upcoming ? <section className="enterprise-panel p-6"><p className="text-sm font-semibold text-violet-700">Upcoming Service</p><h2 className="mt-2 text-xl font-bold text-neutral-950">{upcoming.items[0]?.serviceName}</h2><p className="mt-2 text-sm text-neutral-500">{formatBookingDate(upcoming.scheduledDate)} • {upcoming.scheduledSlot.startTime}</p><p className="mt-2 text-sm font-semibold text-green-700">{bookingStatusConfig[upcoming.bookingStatus].label}</p><a href={`/account/bookings/${upcoming.id}`} className="mt-5 inline-flex h-10 items-center rounded-lg bg-violet-700 px-4 text-sm font-semibold text-white">Track Booking</a></section> : <EmptyPanel title="No upcoming service" text="Book your next home service in minutes." />}
        <div className="grid gap-4 md:grid-cols-2"><EmptyPanel title="Recent Services" text="Completed services will appear here." /><NotificationCenter /></div>
      </div>
    </AccountLayout>
  );
}

export function BookingsClient() {
  const [tab, setTab] = useState<"upcoming" | "completed" | "cancelled">("upcoming");
  const bookings = useBookingStore((state) => state.bookings);
  const filtered = bookings.filter((booking) => tab === "upcoming" ? !["service_completed", "cancelled"].includes(booking.bookingStatus) : tab === "completed" ? booking.bookingStatus === "service_completed" : booking.bookingStatus === "cancelled");
  return (
    <AccountLayout>
      <h1 className="text-3xl font-bold tracking-tight text-neutral-950">My Bookings</h1>
      <div className="mt-6 flex gap-2">{(["upcoming", "completed", "cancelled"] as const).map((item) => <button key={item} onClick={() => setTab(item)} className={`rounded-xl px-4 py-2 text-sm font-semibold capitalize ${tab === item ? "bg-violet-700 text-white" : "border border-neutral-200 bg-white text-neutral-600"}`}>{item}</button>)}</div>
      <div className="mt-6 space-y-4">{filtered.length ? filtered.map((booking) => <BookingCard key={booking.id} booking={booking} />) : <EmptyPanel title={`No ${tab} bookings`} text="Your bookings will appear here." />}</div>
    </AccountLayout>
  );
}

export function BookingDetailClient({ bookingId }: { bookingId: string }) {
  const booking = useBookingStore((state) => state.bookings.find((item) => item.id === bookingId || item.bookingNumber === bookingId));
  const updateStatus = useBookingStore((state) => state.updateStatus);
  const reschedule = useBookingStore((state) => state.reschedule);
  const selectedDate = useCheckoutStore((state) => state.selectedDate);
  const selectedSlot = useCheckoutStore((state) => state.selectedSlot);
  const [showReschedule, setShowReschedule] = useState(false);
  const [reviewed, setReviewed] = useState(false);
  if (!booking) return <AccountLayout><EmptyPanel title="Booking not found" text="Check the booking ID and try again." /></AccountLayout>;
  const config = bookingStatusConfig[booking.bookingStatus];
  return (
    <AccountLayout>
      <div className="space-y-5">
        <section className="enterprise-panel p-6"><p className="text-sm font-semibold text-violet-700">{booking.bookingNumber}</p><h1 className="mt-2 text-2xl font-bold text-neutral-950">{config.label}</h1><p className="mt-2 text-sm text-neutral-500">{config.description}</p>{booking.bookingStatus === "technician_on_the_way" ? <p className="mt-3 rounded-lg bg-violet-50 p-3 text-sm font-semibold text-violet-800">Arriving in approximately 18 minutes</p> : null}</section>
        <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
          <div className="space-y-5">
            <section className="enterprise-card p-5"><h2 className="font-semibold text-neutral-950">Timeline</h2><div className="mt-4"><BookingTimeline status={booking.bookingStatus} /></div></section>
            <section className="enterprise-card p-5"><h2 className="font-semibold text-neutral-950">Live tracking</h2><div className="mt-4 grid h-56 place-items-center rounded-lg bg-neutral-100 text-center text-sm text-neutral-500">Map tracking will appear when your professional is on the way.</div></section>
            <section className="enterprise-card p-5"><h2 className="font-semibold text-neutral-950">Service and payment</h2><p className="mt-2 text-sm text-neutral-600">{booking.items.map((item) => `${item.quantity} × ${item.serviceName}`).join(", ")}</p><p className="mt-2 text-sm text-neutral-600">{booking.address.house}, {booking.address.city}</p><p className="mt-2 text-sm text-neutral-600">{formatBookingDate(booking.scheduledDate)} • {booking.scheduledSlot.startTime}</p><p className="mt-2 font-semibold">{formatCurrency(booking.total)}</p></section>
          </div>
          <div className="space-y-5"><TechnicianCard technician={booking.technician} /><section className="rounded-2xl border border-neutral-200 bg-white p-5"><h2 className="font-semibold text-neutral-950">Actions</h2><div className="mt-4 grid gap-2">{booking.paymentStatus !== "success" ? <RazorpayPaymentButton bookingId={booking.id} /> : null}{!["cancelled", "service_completed"].includes(booking.bookingStatus) ? <><button onClick={() => setShowReschedule(!showReschedule)} className="h-10 rounded-[10px] border border-neutral-200 text-sm font-semibold">Reschedule</button><button onClick={() => window.confirm("Cancel this booking?") && updateStatus(booking.id, "cancelled")} className="h-10 rounded-[10px] text-sm font-semibold text-red-600">Cancel booking</button></> : null}{booking.bookingStatus === "service_completed" && !reviewed ? <ReviewBox onSubmit={() => setReviewed(true)} /> : null}</div></section></div>
        </div>
        {showReschedule ? <section className="rounded-2xl border border-neutral-200 bg-white p-5"><h2 className="font-semibold text-neutral-950">Reschedule</h2><div className="mt-4"><DateSelector /></div><div className="mt-5"><TimeSlotSelector /></div><button onClick={() => { if (selectedDate && selectedSlot) { reschedule(booking.id, selectedDate, selectedSlot); setShowReschedule(false); } }} className="mt-5 h-10 rounded-[10px] bg-violet-700 px-4 text-sm font-semibold text-white">Save new slot</button></section> : null}
      </div>
    </AccountLayout>
  );
}

export function AddressesClient() {
  const addresses = useAddressStore((state) => state.addresses);
  return <AccountLayout><h1 className="text-3xl font-bold tracking-tight text-neutral-950">Saved Addresses</h1><div className="mt-6 grid gap-4 md:grid-cols-2">{addresses.map((address) => <AddressCard key={address.id} address={address} actions />)}</div><div className="mt-6"><AddressForm /></div></AccountLayout>;
}

export function ProfileClient() {
  const user = useAuthStore((state) => state.user);
  const [saved, setSaved] = useState(false);
  return <AccountLayout><h1 className="text-3xl font-bold tracking-tight text-neutral-950">Profile</h1><form onSubmit={(event) => { event.preventDefault(); setSaved(true); }} className="mt-6 max-w-xl rounded-2xl border border-neutral-200 bg-white p-5"><label className="block text-sm font-semibold">Full Name<input defaultValue={user?.name ?? "Dinesh Kumar"} className="mt-2 h-11 w-full rounded-xl border border-neutral-200 px-3 font-normal" /></label><label className="mt-4 block text-sm font-semibold">Mobile<input value={user?.phone ?? "9876543242"} readOnly className="mt-2 h-11 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 font-normal" /></label><label className="mt-4 block text-sm font-semibold">Email<input defaultValue={user?.email ?? "dinesh@example.com"} className="mt-2 h-11 w-full rounded-xl border border-neutral-200 px-3 font-normal" /></label><button className="mt-5 h-10 rounded-[10px] bg-violet-700 px-4 text-sm font-semibold text-white">Save profile</button>{saved ? <p className="mt-3 text-sm text-green-700">Profile saved.</p> : null}</form></AccountLayout>;
}

export function SupportClient() {
  return <AccountLayout><h1 className="text-3xl font-bold tracking-tight text-neutral-950">Support</h1><div className="mt-6 grid gap-4 md:grid-cols-2"><SupportCard icon={MessageCircle} title="Chat with us" text="Start a support chat for booking help." action="Start chat" /><SupportCard icon={Phone} title="Call support" text="Call architecture is ready for real support numbers." action="Call support" /><SupportCard icon={Headphones} title="FAQs" text="Find fast answers for bookings, refunds and warranty." action="Open FAQs" /><SupportTicketForm /></div></AccountLayout>;
}

function EmptyPanel({ title, text }: { title: string; text: string }) {
  return <div className="enterprise-card p-6"><h2 className="font-semibold text-neutral-950">{title}</h2><p className="mt-2 text-sm text-neutral-500">{text}</p></div>;
}

function ReviewBox({ onSubmit }: { onSubmit: () => void }) {
  return <div className="rounded-xl bg-neutral-50 p-3"><p className="text-sm font-semibold">Rate your experience</p><div className="my-2 text-amber-500">★★★★★</div><textarea className="w-full rounded-lg border border-neutral-200 p-2 text-sm" placeholder="Short comment" /><button onClick={onSubmit} className="mt-2 text-sm font-semibold text-violet-700">Submit Review</button></div>;
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}
