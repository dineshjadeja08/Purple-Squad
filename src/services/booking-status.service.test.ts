import { describe, expect, it } from "vitest";
import { canTransitionBooking } from "@/services/booking-status.service";

describe("booking status transitions", () => {
  it("allows the normal technician progression", () => {
    expect(canTransitionBooking("technician_assigned", "technician_on_the_way")).toBe(true);
    expect(canTransitionBooking("technician_on_the_way", "arrived")).toBe(true);
    expect(canTransitionBooking("arrived", "service_started")).toBe(true);
    expect(canTransitionBooking("service_started", "service_completed")).toBe(true);
  });

  it("blocks unsafe jumps", () => {
    expect(canTransitionBooking("technician_assigned", "service_completed")).toBe(false);
  });
});
