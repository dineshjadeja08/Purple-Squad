import { describe, expect, it } from "vitest";
import { cancelBookingSchema, createBookingSchema, refundRequestSchema, rescheduleBookingSchema, supportTicketSchema, trackingLookupSchema } from "@/schemas/server.schema";

describe("server operation validation", () => {
  it("accepts a valid booking creation payload", () => {
    const result = createBookingSchema.safeParse({
      addressId: "00000000-0000-4000-8000-000000000001",
      serviceAreaId: "00000000-0000-4000-8000-000000000002",
      slotId: "00000000-0000-4000-8000-000000000003",
      items: [{ packageId: "00000000-0000-4000-8000-000000000004", quantity: 1 }],
      issueTypes: ["not_cooling"],
      paymentMethod: "mock",
    });
    expect(result.success).toBe(true);
  });

  it("rejects empty booking items", () => {
    const result = createBookingSchema.safeParse({
      addressId: "00000000-0000-4000-8000-000000000001",
      serviceAreaId: "00000000-0000-4000-8000-000000000002",
      slotId: "00000000-0000-4000-8000-000000000003",
      items: [],
    });
    expect(result.success).toBe(false);
  });

  it("validates cancellation and rescheduling identifiers", () => {
    expect(cancelBookingSchema.safeParse({ bookingId: "bad", reason: "Timing issue" }).success).toBe(false);
    expect(rescheduleBookingSchema.safeParse({ bookingId: "00000000-0000-4000-8000-000000000001", slotId: "bad" }).success).toBe(false);
  });

  it("requires booking number and mobile for tracking lookup", () => {
    expect(trackingLookupSchema.safeParse({ bookingNumber: "PS-260816-1048", mobile: "9876543242" }).success).toBe(true);
    expect(trackingLookupSchema.safeParse({ bookingNumber: "PS-260816-1048", mobile: "123" }).success).toBe(false);
  });

  it("validates support ticket and refund request payloads", () => {
    expect(supportTicketSchema.safeParse({ category: "Payment issue", subject: "Payment stuck", message: "The payment is pending after checkout." }).success).toBe(true);
    expect(supportTicketSchema.safeParse({ category: "Unknown", subject: "Payment stuck", message: "The payment is pending after checkout." }).success).toBe(false);
    expect(refundRequestSchema.safeParse({ paymentId: "00000000-0000-4000-8000-000000000001", amountPaise: 49900, reason: "Duplicate payment" }).success).toBe(true);
    expect(refundRequestSchema.safeParse({ paymentId: "bad", amountPaise: 0, reason: "No" }).success).toBe(false);
  });
});
