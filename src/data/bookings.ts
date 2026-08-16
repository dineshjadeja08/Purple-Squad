import { demoAddresses } from "@/data/addresses";
import { demoTechnician } from "@/data/technicians";
import { timeSlots } from "@/data/time-slots";
import type { Booking } from "@/types";

export const demoBookings: Booking[] = [
  {
    id: "booking-demo-upcoming",
    bookingNumber: "PS-260816-1048",
    customerId: "user-dinesh",
    items: [{ serviceId: "svc-ac-foam", serviceName: "AC Foam Jet Service", quantity: 1, unitPrice: 799, thumbnail: "", duration: "60 mins", warranty: "10-day service warranty" }],
    address: demoAddresses[0],
    scheduledDate: "2026-08-17T00:00:00.000Z",
    scheduledSlot: timeSlots[1],
    issueTypes: ["Not cooling"],
    customerNotes: "The AC is running but the room is not cooling properly.",
    attachments: [],
    subtotal: 999,
    discount: 200,
    visitFee: 0,
    tax: 40,
    total: 839,
    couponCode: "WELCOME100",
    paymentMethod: "pay_after_service",
    paymentStatus: "pending",
    bookingStatus: "technician_assigned",
    technician: demoTechnician,
    createdAt: "2026-08-16T08:00:00.000Z",
    updatedAt: "2026-08-16T08:00:00.000Z",
  },
];
