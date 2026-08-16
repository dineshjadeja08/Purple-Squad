import crypto from "node:crypto";
import { describe, expect, it } from "vitest";
import { verifyRazorpayPaymentSignature, verifyRazorpayWebhookSignature } from "@/lib/razorpay/signature";

describe("Razorpay signature verification", () => {
  it("accepts a valid payment signature", () => {
    const secret = "test_secret";
    const orderId = "order_123";
    const paymentId = "pay_123";
    const signature = crypto.createHmac("sha256", secret).update(`${orderId}|${paymentId}`).digest("hex");
    expect(verifyRazorpayPaymentSignature({ orderId, paymentId, signature, secret })).toBe(true);
  });

  it("rejects an invalid payment signature", () => {
    expect(verifyRazorpayPaymentSignature({ orderId: "order_123", paymentId: "pay_123", signature: "bad_signature", secret: "test_secret" })).toBe(false);
  });

  it("validates webhook signatures over raw body", () => {
    const secret = "webhook_secret";
    const rawBody = JSON.stringify({ event: "payment.captured" });
    const signature = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
    expect(verifyRazorpayWebhookSignature(rawBody, signature, secret)).toBe(true);
  });
});
