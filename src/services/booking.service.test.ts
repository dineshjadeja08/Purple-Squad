import { describe, expect, it } from "vitest";
import { demoAddresses } from "@/data/addresses";
import { timeSlots } from "@/data/time-slots";
import { bookingStatusConfig } from "@/constants/booking-status";
import { bookingService, createBookingNumber } from "@/services/booking.service";
import type { CartLine } from "@/types";

const items: CartLine[] = [{ serviceId: "svc-ac-checkup", serviceName: "AC Check-up", quantity: 1, unitPrice: 399, discount: 0, thumbnail: "" }];

describe("booking service", () => {
  it("creates a customer-facing booking number", () => {
    expect(createBookingNumber(new Date("2026-08-16T00:00:00.000Z"))).toMatch(/^PS-260816-\d{4}$/);
  });

  it("creates a booking from checkout state", async () => {
    const booking = await bookingService.createBooking({
      customerId: "user-test",
      items,
      address: demoAddresses[0],
      scheduledDate: "2026-08-17T00:00:00.000Z",
      scheduledSlot: timeSlots[0],
      issueTypes: ["Not cooling"],
      attachments: [],
      paymentMethod: "pay_after_service",
    });
    expect(booking.bookingNumber).toMatch(/^PS-/);
    expect(booking.bookingStatus).toBe("technician_assigned");
  });

  it("maps statuses to customer-friendly labels", () => {
    expect(bookingStatusConfig.technician_assigned.label).toBe("Professional assigned");
  });
});
