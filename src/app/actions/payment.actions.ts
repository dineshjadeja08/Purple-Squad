"use server";

import { paymentGatewayService } from "@/services/payment-gateway.service";

export async function createPaymentOrderAction(bookingId: string) {
  try {
    return await paymentGatewayService.createOrder(bookingId);
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Could not create payment order." };
  }
}

export async function verifyPaymentAction(input: { orderId: string; paymentId: string; signature: string }) {
  try {
    return await paymentGatewayService.verifyPayment(input);
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Could not verify payment." };
  }
}
