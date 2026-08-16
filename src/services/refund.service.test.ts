import { describe, expect, it } from "vitest";
import { refundService } from "@/services/refund.service";

describe("refund policy", () => {
  it("allows early-stage refunds without review before assignment", () => {
    expect(refundService.getPolicy("confirmed")).toEqual({ eligible: true, reviewRequired: false });
  });

  it("requires review once operations are in progress", () => {
    expect(refundService.getPolicy("technician_on_the_way")).toEqual({ eligible: true, reviewRequired: true });
  });

  it("blocks refund requests after completion or cancellation", () => {
    expect(refundService.getPolicy("service_completed")).toEqual({ eligible: false, reviewRequired: true });
    expect(refundService.getPolicy("cancelled")).toEqual({ eligible: false, reviewRequired: true });
  });
});
