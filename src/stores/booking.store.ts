"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { demoBookings } from "@/data/bookings";
import type { Booking, BookingStatus, TimeSlot } from "@/types";

type BookingState = {
  bookings: Booking[];
  addBooking: (booking: Booking) => void;
  updateStatus: (id: string, status: BookingStatus) => void;
  reschedule: (id: string, date: string, slot: TimeSlot) => void;
};

export const useBookingStore = create<BookingState>()(
  persist(
    (set, get) => ({
      bookings: demoBookings,
      addBooking: (booking) => set({ bookings: [booking, ...get().bookings] }),
      updateStatus: (id, status) => set({ bookings: get().bookings.map((booking) => booking.id === id ? { ...booking, bookingStatus: status, updatedAt: new Date().toISOString() } : booking) }),
      reschedule: (id, scheduledDate, scheduledSlot) => set({ bookings: get().bookings.map((booking) => booking.id === id ? { ...booking, scheduledDate, scheduledSlot, updatedAt: new Date().toISOString() } : booking) }),
    }),
    { name: "purple-squad-bookings" },
  ),
);
