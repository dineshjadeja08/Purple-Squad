import { describe, expect, it } from "vitest";

function webhookKey(provider: string, eventId: string) {
  return `${provider}:${eventId}`;
}

describe("payment idempotency keys", () => {
  it("uses provider and event id for webhook replay protection", () => {
    expect(webhookKey("razorpay", "evt_123")).toBe(webhookKey("razorpay", "evt_123"));
    expect(webhookKey("razorpay", "evt_123")).not.toBe(webhookKey("razorpay", "evt_456"));
  });
});
