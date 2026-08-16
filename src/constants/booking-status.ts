import { CheckCircle2, MapPin, PlayCircle, UserCheck, XCircle } from "lucide-react";
import type { BookingStatus } from "@/types";

export const bookingStatusConfig: Record<BookingStatus, { label: string; description: string; variant: "green" | "violet" | "neutral" | "red"; icon: typeof CheckCircle2; timelineStep: number }> = {
  confirmed: { label: "Confirmed", description: "Your booking has been confirmed.", variant: "violet", icon: CheckCircle2, timelineStep: 0 },
  technician_assigned: { label: "Professional assigned", description: "A verified professional has been assigned.", variant: "violet", icon: UserCheck, timelineStep: 1 },
  technician_on_the_way: { label: "On the way", description: "Your professional is heading to your address.", variant: "violet", icon: MapPin, timelineStep: 2 },
  arrived: { label: "Arrived", description: "Your professional has arrived.", variant: "green", icon: MapPin, timelineStep: 3 },
  service_started: { label: "Service started", description: "The service is in progress.", variant: "green", icon: PlayCircle, timelineStep: 4 },
  service_completed: { label: "Completed", description: "Your service is complete.", variant: "green", icon: CheckCircle2, timelineStep: 5 },
  cancelled: { label: "Cancelled", description: "This booking was cancelled.", variant: "red", icon: XCircle, timelineStep: -1 },
};

export const timelineSteps = [
  "Booking confirmed",
  "Professional assigned",
  "Professional on the way",
  "Arrived",
  "Service started",
  "Service completed",
];
