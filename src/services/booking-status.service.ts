import type { BookingStatus } from "@/types";

export const allowedBookingTransitions: Record<BookingStatus, BookingStatus[]> = {
  confirmed: ["technician_assigned", "cancelled"],
  technician_assigned: ["technician_on_the_way", "cancelled"],
  technician_on_the_way: ["arrived", "cancelled"],
  arrived: ["service_started"],
  service_started: ["service_completed"],
  service_completed: [],
  cancelled: [],
};

export function canTransitionBooking(from: BookingStatus, to: BookingStatus) {
  return allowedBookingTransitions[from].includes(to);
}
